"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { sitePictures } from "@/config/posts";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { parseBody } from "@/lib/post-body";
import { POSTS_TAG, seedStarterPosts } from "@/lib/posts";
import { text, type FormState } from "@/lib/validation";

/**
 * Makes a change show on the very next visit. The path is expired as well as
 * the data, because a "not found" page cached while the article was a draft
 * would otherwise be served once more after publishing.
 */
function refreshBlog() {
  updateTag(POSTS_TAG);
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/sitemap.xml");
}

const slugify = (title: string) =>
  title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 80)
    .replace(/^-+|-+$/g, "");

/** Saves an article. `intent` is "draft", "publish" or "save" (keep its current state). */
export async function savePost(_state: FormState, data: FormData): Promise<FormState> {
  await requireAdmin();
  const id = text(data, "id");
  const intent = text(data, "intent");
  const fields = {
    title: text(data, "title"),
    category: text(data, "category"),
    excerpt: text(data, "excerpt"),
    image: text(data, "image"),
    alt: text(data, "alt").slice(0, 160),
    body: text(data, "body"),
  };

  if (fields.title.length < 3 || fields.title.length > 140) return { message: "Give the article a title of 3 to 140 characters." };
  if (!fields.category || fields.category.length > 40) return { message: "Enter a category, for example Skincare tips." };
  if (fields.excerpt.length < 10 || fields.excerpt.length > 300) return { message: "Write a short introduction of 10 to 300 characters." };
  if (!sitePictures.includes(fields.image) && !/^\/media\/[a-z0-9]+$/.test(fields.image)) return { message: "Choose or upload a picture." };
  if (!parseBody(fields.body).some((section) => section.text.length)) return { message: "Write at least one paragraph in the article." };
  if (fields.body.length > 100_000) return { message: "This article is too long. Please split it into two." };
  fields.alt ||= fields.title;

  let savedId = id;
  try {
    // So the articles already on the website stay there when the first edit is made.
    await seedStarterPosts();

    if (id) {
      const existing = await db.post.findUnique({ where: { id } });
      if (!existing) return { message: "This article no longer exists." };
      const published = intent === "publish" || existing.published;
      await db.post.update({
        where: { id },
        data: {
          ...fields,
          published,
          publishedAt: published ? (existing.publishedAt ?? new Date()) : existing.publishedAt,
        },
      });
    } else {
      const base = slugify(fields.title) || "article";
      let slug = base;
      for (let n = 2; await db.post.findUnique({ where: { slug } }); n++) slug = `${base}-${n}`;
      const published = intent === "publish";
      const created = await db.post.create({
        data: { ...fields, slug, published, publishedAt: published ? new Date() : null },
      });
      savedId = created.id;
    }
  } catch (error) {
    console.error(error);
    return { message: "That could not be saved. Please try again." };
  }

  refreshBlog();
  if (!id) redirect(`/admin/blog/${savedId}`);
  return { success: true, message: intent === "publish" ? "Published. It is on the website now." : "Saved." };
}

export async function unpublishPost(data: FormData) {
  await requireAdmin();
  await db.post.updateMany({ where: { id: text(data, "id") }, data: { published: false } });
  refreshBlog();
}

export async function deletePost(_state: FormState, data: FormData): Promise<FormState> {
  await requireAdmin();
  if (data.get("confirm") !== "on") return { message: "Please tick the box to confirm." };
  // An empty table means "show the starter articles", so the last one stays.
  if ((await db.post.count()) <= 1) return { message: "This is your only article. Unpublish it instead, or write another first." };
  await db.post.deleteMany({ where: { id: text(data, "id") } });
  refreshBlog();
  redirect("/admin/blog");
}

export async function loadStarterPosts(): Promise<FormState> {
  await requireAdmin();
  const count = await seedStarterPosts();
  if (!count) return { message: "Articles are already loaded." };
  refreshBlog();
  return { success: true, message: `${count} articles loaded.` };
}

const MAX_BYTES = 900 * 1024;

function imageType(bytes: Uint8Array) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  const tag = (from: number) => String.fromCharCode(...bytes.subarray(from, from + 4));
  if (tag(0) === "RIFF" && tag(8) === "WEBP") return "image/webp";
  if (bytes[0] === 0x89 && tag(1).startsWith("PNG")) return "image/png";
  return null;
}

export async function uploadPicture(data: FormData): Promise<{ path: string } | { error: string }> {
  await requireAdmin();
  const file = data.get("file");
  if (!(file instanceof File) || !file.size) return { error: "Choose a picture first." };
  if (file.size > MAX_BYTES) return { error: "That picture is too large. Please try another." };
  const bytes = new Uint8Array(await file.arrayBuffer());
  // Judged by the file's contents, not the name or type the browser claims.
  const mime = imageType(bytes);
  if (!mime) return { error: "Please use a JPG, PNG or WebP picture." };
  const { id } = await db.media.create({ data: { mime, data: bytes }, select: { id: true } });
  return { path: `/media/${id}` };
}

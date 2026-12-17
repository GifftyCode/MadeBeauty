"use client";

import Image from "next/image";
import { startTransition, useActionState, useState, type FormEvent } from "react";
import { deletePost, loadStarterPosts, savePost, uploadPicture } from "@/app/actions/admin-blog";
import { Button } from "@/components/ui/Button";
import { sitePictures } from "@/config/posts";
import { cn } from "@/lib/cn";

const input =
  "mt-2 min-h-11 w-full rounded-xl border border-clay-300 bg-white px-4 text-base font-normal text-espresso-900";
const label = "block text-sm font-semibold text-espresso-900";
const hint = "mt-1 block text-xs font-normal text-muted";

/** Shrinks a photo in the browser, so a 6 MB phone picture becomes a few hundred KB. */
async function shrink(file: File) {
  const bitmap = await createImageBitmap(file);
  for (const [side, quality] of [[1600, 0.82], [1400, 0.72], [1100, 0.65], [800, 0.6]]) {
    const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext("2d");
    if (!context) break;
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", quality));
    if (blob && blob.size < 880 * 1024) return blob;
  }
  throw new Error("Could not shrink the picture");
}

type Fields = {
  title: string;
  category: string;
  excerpt: string;
  image: string;
  alt: string;
  body: string;
};

type Props = {
  post?: Fields & { id: string; published: boolean };
  categories: string[];
};

export function PostEditor({ post, categories }: Props) {
  const [state, action, pending] = useActionState(savePost, {});
  const [fields, setFields] = useState<Fields>(
    post ?? { title: "", category: "", excerpt: "", image: "", alt: "", body: "" },
  );
  const [upload, setUpload] = useState({ busy: false, error: "" });
  const set = (name: keyof Fields) => (value: string) =>
    setFields((now) => ({ ...now, [name]: value }));

  // Submitted by hand, so React does not reset a long article if a check fails.
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const data = new FormData(event.currentTarget, submitter);
    startTransition(() => action(data));
  }

  async function pick(file: File | undefined) {
    if (!file) return;
    setUpload({ busy: true, error: "" });
    try {
      const data = new FormData();
      data.set("file", new File([await shrink(file)], "picture.jpg", { type: "image/jpeg" }));
      const result = await uploadPicture(data);
      if ("error" in result) return setUpload({ busy: false, error: result.error });
      set("image")(result.path);
      setUpload({ busy: false, error: "" });
    } catch {
      setUpload({ busy: false, error: "That picture could not be uploaded. Please try a JPG or PNG." });
    }
  }

  const uploaded = fields.image.startsWith("/media/");

  return (
    <form onSubmit={submit} className="space-y-6 rounded-4xl bg-white p-6 shadow-sm sm:p-8">
      {post && <input type="hidden" name="id" value={post.id} />}
      <input type="hidden" name="image" value={fields.image} />

      <label className={label}>
        Title
        <input name="title" required maxLength={140} value={fields.title} onChange={(e) => set("title")(e.target.value)} className={input} />
      </label>

      <label className={label}>
        Category
        <input name="category" required maxLength={40} list="post-categories" placeholder="Skincare tips" value={fields.category} onChange={(e) => set("category")(e.target.value)} className={input} />
        <datalist id="post-categories">
          {categories.map((category) => (
            <option key={category} value={category} />
          ))}
        </datalist>
      </label>

      <label className={label}>
        Short introduction
        <textarea name="excerpt" required maxLength={300} rows={3} value={fields.excerpt} onChange={(e) => set("excerpt")(e.target.value)} className={cn(input, "py-3")} />
        <span className={hint}>One or two sentences. Shown on the blog page and at the top of the article.</span>
      </label>

      <fieldset>
        <legend className={label}>Picture</legend>
        <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {[...(uploaded ? [fields.image] : []), ...sitePictures].map((path) => (
            <li key={path}>
              <button
                type="button"
                aria-pressed={fields.image === path}
                aria-label={path.startsWith("/media/") ? "Your uploaded picture" : `Use ${path.split("/").pop()}`}
                onClick={() => set("image")(path)}
                className="relative block aspect-square w-full cursor-pointer overflow-hidden rounded-xl ring-clay-700 ring-offset-2 aria-pressed:ring-2"
              >
                <Image src={path} alt="" fill sizes="8rem" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
        <label className="mt-4 block text-sm text-espresso-700">
          Or upload your own photo
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={upload.busy}
            onChange={(e) => {
              void pick(e.target.files?.[0]);
              e.target.value = "";
            }}
            className="mt-2 block w-full text-sm file:mr-4 file:min-h-11 file:cursor-pointer file:rounded-full file:border file:border-clay-300 file:bg-white file:px-5"
          />
        </label>
        <p role="status" className={cn("mt-2 text-sm empty:hidden", upload.error ? "text-red-700" : "text-muted")}>
          {upload.busy ? "Uploading…" : upload.error}
        </p>
      </fieldset>

      <label className={label}>
        Describe the picture
        <input name="alt" maxLength={160} value={fields.alt} onChange={(e) => set("alt")(e.target.value)} className={input} />
        <span className={hint}>For people who cannot see it, for example: Guest receiving a facial.</span>
      </label>

      <label className={label}>
        Article
        <textarea name="body" required rows={18} value={fields.body} onChange={(e) => set("body")(e.target.value)} placeholder={"## Start with the basics\n\nWrite your first paragraph here.\n\nLeave an empty line to start a new paragraph.\n\n## Your next heading\n\nAnd carry on."} className={cn(input, "py-3 leading-7")} />
        <span className={hint}>Leave an empty line between paragraphs. Start a line with ## and a space to make it a heading.</span>
      </label>

      <p role="status" className={cn("text-sm empty:hidden", state.success ? "text-clay-800" : "text-red-700")}>
        {pending ? "" : state.message}
      </p>

      <div className="flex flex-wrap gap-3">
        {post?.published ? (
          <Button type="submit" name="intent" value="save" disabled={pending || upload.busy}>
            {pending ? "Saving" : "Save changes"}
          </Button>
        ) : (
          <>
            <Button type="submit" name="intent" value="publish" disabled={pending || upload.busy}>
              Publish
            </Button>
            <Button type="submit" name="intent" value="draft" variant="outline" disabled={pending || upload.busy}>
              Save as draft
            </Button>
          </>
        )}
      </div>
    </form>
  );
}

export function DeletePostForm({ id }: { id: string }) {
  const [state, action, pending] = useActionState(deletePost, {});
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="id" value={id} />
      <label className="flex gap-3 text-sm text-espresso-700">
        <input type="checkbox" name="confirm" required className="mt-0.5 size-4 accent-clay-700" />
        I want to delete this article for good.
      </label>
      <p role="alert" className="text-sm text-red-700 empty:hidden">{state.message}</p>
      <Button type="submit" variant="dark" disabled={pending}>
        {pending ? "Deleting" : "Delete article"}
      </Button>
    </form>
  );
}

export function StarterPostsButton() {
  const [state, action, pending] = useActionState(loadStarterPosts, {});
  return (
    <form action={action} className="space-y-3">
      <Button type="submit" variant="outline" disabled={pending}>
        {pending ? "Loading" : "Load the starter articles"}
      </Button>
      <p role="status" className="text-sm text-red-700 empty:hidden">{state.message}</p>
    </form>
  );
}

"use server";

import { revalidatePath, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { GALLERY_TAG } from "@/lib/gallery";
import { text, type FormState } from "@/lib/validation";

const MAX_BYTES = 500 * 1024;

async function jpeg(value: FormDataEntryValue | null) {
  if (!(value instanceof File) || !value.size || value.size > MAX_BYTES) return null;
  const bytes = new Uint8Array(await value.arrayBuffer());
  // The browser always sends a resized JPEG. Checked by contents, not by name.
  return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff ? bytes : null;
}

export async function addGalleryItem(_state: FormState, data: FormData): Promise<FormState> {
  await requireAdmin();
  const treatment = text(data, "treatment");
  if (treatment.length < 2 || treatment.length > 80) return { message: "Enter the name of the treatment." };
  if (data.get("consent") !== "on") return { message: "Please confirm you have the client's written consent." };

  const [beforeData, afterData] = await Promise.all([jpeg(data.get("before")), jpeg(data.get("after"))]);
  if (!beforeData || !afterData) return { message: "Please choose both a before and an after photo." };

  try {
    await db.galleryItem.create({
      data: { treatment, beforeData, afterData, consentConfirmedAt: new Date() },
      select: { id: true },
    });
  } catch (error) {
    console.error(error);
    return { message: "That could not be saved. Please try again." };
  }
  revalidatePath("/admin/gallery");
  return { success: true, message: "Added. Check it below, then show it on the website." };
}

function refresh() {
  updateTag(GALLERY_TAG);
  revalidatePath("/");
  revalidatePath("/admin/gallery");
}

export async function setGalleryPublished(data: FormData) {
  await requireAdmin();
  const published = text(data, "published") === "true";
  await db.galleryItem.updateMany({
    where: { id: text(data, "id") },
    data: { published, publishedAt: published ? new Date() : null },
  });
  refresh();
}

export async function deleteGalleryItem(data: FormData) {
  await requireAdmin();
  if (data.get("confirm") !== "on") return;
  await db.galleryItem.deleteMany({ where: { id: text(data, "id") } });
  refresh();
}

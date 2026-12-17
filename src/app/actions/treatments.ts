"use server";

import { revalidatePath, updateTag } from "next/cache";
import { serviceCategories } from "@/config/services";
import { treatmentSlug } from "@/config/treatments";
import { requireAdmin } from "@/lib/admin";
import { CATALOGUE_TAG, seedStarterTreatments } from "@/lib/catalogue";
import { db } from "@/lib/db";
import { text, type FormState } from "@/lib/validation";

const categoryIds = serviceCategories.map((category) => category.id);

/**
 * Makes a change show on the very next visit. The pages are expired as well as
 * the data, otherwise a prebuilt treatment page is served once more as it was.
 */
function refreshTreatments() {
  updateTag(CATALOGUE_TAG);
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/services/[slug]", "page");
}

type Fields = {
  name: string;
  categoryId: string;
  summary: string;
  minutes: number;
  price: number;
};

/** Returns an error message, or null when the fields are acceptable. */
function problem(fields: Fields) {
  if (fields.name.length < 2 || fields.name.length > 80) {
    return "Give the treatment a name of 2 to 80 characters.";
  }
  if (!categoryIds.includes(fields.categoryId)) return "Choose a category.";
  if (fields.summary.length < 5 || fields.summary.length > 200) {
    return "Write a short summary of 5 to 200 characters.";
  }
  if (!Number.isInteger(fields.minutes) || fields.minutes < 5 || fields.minutes > 480) {
    return "Duration must be between 5 and 480 minutes.";
  }
  if (!Number.isInteger(fields.price) || fields.price < 0 || fields.price > 10_000_000) {
    return "Enter the price in naira, as a whole number.";
  }
  return null;
}

async function freeSlug(name: string) {
  const base = treatmentSlug(name) || "treatment";
  let slug = base;
  for (let n = 2; await db.treatment.findUnique({ where: { slug } }); n++) {
    slug = `${base}-${n}`;
  }
  return slug;
}

async function nextOrder() {
  const last = await db.treatment.aggregate({ _max: { sortOrder: true } });
  return (last._max.sortOrder ?? 0) + 1;
}

export async function saveTreatment(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  await requireAdmin();
  const id = text(data, "id");
  const fields: Fields = {
    name: text(data, "name"),
    categoryId: text(data, "categoryId"),
    summary: text(data, "summary"),
    minutes: Number(text(data, "minutes")),
    price: Number(text(data, "price").replace(/[,\s₦]/g, "")),
  };
  const image = text(data, "image");
  if (image && !/^\/media\/[a-z0-9]+$/.test(image)) return { message: "Please upload the photo again." };
  const photo = { image: image || null, alt: (image && text(data, "alt").slice(0, 160)) || null };
  const flags = {
    active: data.get("active") === "on",
    popular: data.get("popular") === "on",
  };

  const message = problem(fields);
  if (message) return { message };

  try {
    if (id) {
      await db.treatment.update({ where: { id }, data: { ...fields, ...photo, ...flags } });
    } else {
      await db.treatment.create({
        data: {
          ...fields,
          ...photo,
          ...flags,
          slug: await freeSlug(fields.name),
          sortOrder: await nextOrder(),
        },
      });
    }
  } catch (error) {
    console.error(error);
    return { message: "That could not be saved. Please try again." };
  }

  refreshTreatments();
  return { success: true, message: id ? "Saved." : "Treatment added." };
}

/** Puts the starter list into an empty database. */
export async function loadStarterTreatments(): Promise<FormState> {
  await requireAdmin();
  const count = await seedStarterTreatments();
  if (!count) return { message: "Treatments are already loaded." };
  refreshTreatments();
  return { success: true, message: `${count} treatments loaded.` };
}

/** Reads one CSV line, allowing "quoted, values". */
function cells(line: string) {
  const out: string[] = [];
  let current = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (quoted) {
      if (char === '"' && line[i + 1] === '"') {
        current += '"';
        i++;
      } else if (char === '"') quoted = false;
      else current += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") {
      out.push(current.trim());
      current = "";
    } else current += char;
  }
  out.push(current.trim());
  return out;
}

const MAX_BYTES = 100_000;
const MAX_ROWS = 300;

/**
 * Adds new treatments and updates existing ones (matched by name) from a CSV
 * file with the columns: name, category, minutes, price, summary.
 */
export async function importTreatments(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  await requireAdmin();
  const file = data.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { message: "Choose a CSV file first." };
  }
  if (file.size > MAX_BYTES) return { message: "That file is too large." };

  const lines = (await file.text())
    .replace(/^﻿/, "")
    .split(/\r?\n/)
    .filter((line) => line.trim());
  const header = cells(lines[0] ?? "").map((name) => name.toLowerCase());
  const col = (name: string) => header.indexOf(name);
  const missing = ["name", "category", "minutes", "price"].filter(
    (name) => col(name) === -1,
  );
  if (missing.length) {
    return { message: `The first row must include: ${missing.join(", ")}.` };
  }
  if (lines.length - 1 > MAX_ROWS) {
    return { message: `Please import ${MAX_ROWS} treatments or fewer at a time.` };
  }

  const categoryFor = (value: string) =>
    serviceCategories.find(
      (category) =>
        category.id === value.toLowerCase() ||
        category.title.toLowerCase() === value.toLowerCase(),
    )?.id;

  let added = 0;
  let updated = 0;
  const skipped: string[] = [];
  let order = await nextOrder();

  for (const [index, line] of lines.slice(1).entries()) {
    const row = cells(line);
    const get = (name: string) => row[col(name)] ?? "";
    const fields: Fields = {
      name: get("name"),
      categoryId: categoryFor(get("category")) ?? "",
      summary: get("summary") || "Ask us for details.",
      minutes: Number(get("minutes")),
      price: Number(get("price").replace(/[,\s₦]/g, "")),
    };
    const reason = problem(fields);
    if (reason) {
      skipped.push(`Row ${index + 2}: ${reason}`);
      continue;
    }

    const slug = treatmentSlug(fields.name);
    const existing = await db.treatment.findUnique({ where: { slug } });
    if (existing) {
      await db.treatment.update({
        where: { slug },
        data: { ...fields, summary: get("summary") || existing.summary },
      });
      updated++;
    } else {
      await db.treatment.create({ data: { ...fields, slug, sortOrder: order++ } });
      added++;
    }
  }

  refreshTreatments();
  const shown = skipped.slice(0, 5).join(" ");
  const more = skipped.length > 5 ? ` and ${skipped.length - 5} more.` : "";
  return {
    success: added + updated > 0,
    message:
      `Added ${added}, updated ${updated}, skipped ${skipped.length}.` +
      (skipped.length ? ` ${shown}${more}` : ""),
  };
}

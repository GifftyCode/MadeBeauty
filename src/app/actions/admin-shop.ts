"use server";

import { revalidatePath, updateTag } from "next/cache";
import { after } from "next/server";
import { productImages, productSlug } from "@/config/products";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { sendOrderCancelled } from "@/lib/order-emails";
import { PRODUCTS_TAG, seedStarterProducts } from "@/lib/products";
import { text, type FormState } from "@/lib/validation";

export async function saveProduct(_state: FormState, data: FormData): Promise<FormState> {
  await requireAdmin();
  const id = text(data, "id");
  const fields = {
    name: text(data, "name"),
    category: text(data, "category"),
    size: text(data, "size"),
    summary: text(data, "summary"),
    image: text(data, "image"),
    alt: text(data, "alt"),
    price: Number(text(data, "price").replace(/[,\s₦]/g, "")),
    stock: Number(text(data, "stock")),
  };
  const flags = { active: data.get("active") === "on", featured: data.get("featured") === "on" };

  if (fields.name.length < 2 || fields.name.length > 80) return { message: "Give the product a name of 2 to 80 characters." };
  if (!fields.category || fields.category.length > 40) return { message: "Enter a category, for example Serums." };
  if (!fields.size || fields.size.length > 30) return { message: "Enter the size, for example 50 ml." };
  if (fields.summary.length < 5 || fields.summary.length > 200) return { message: "Write a short summary of 5 to 200 characters." };
  if (!productImages.includes(fields.image) && !/^\/media\/[a-z0-9]+$/.test(fields.image)) return { message: "Upload a photo or choose a picture." };
  if (!Number.isInteger(fields.price) || fields.price < 0 || fields.price > 10_000_000) return { message: "Enter the price in naira, as a whole number." };
  if (!Number.isInteger(fields.stock) || fields.stock < 0 || fields.stock > 100_000) return { message: "Stock must be a whole number, 0 or more." };
  fields.alt = fields.alt.slice(0, 120) || fields.name;

  try {
    if (id) {
      await db.product.update({ where: { id }, data: { ...fields, ...flags } });
    } else {
      const base = productSlug(fields.name) || "product";
      let slug = base;
      for (let n = 2; await db.product.findUnique({ where: { slug } }); n++) slug = `${base}-${n}`;
      const last = await db.product.aggregate({ _max: { sortOrder: true } });
      await db.product.create({
        data: { ...fields, ...flags, slug, sortOrder: (last._max.sortOrder ?? 0) + 1 },
      });
    }
  } catch (error) {
    console.error(error);
    return { message: "That could not be saved. Please try again." };
  }
  updateTag(PRODUCTS_TAG);
  return { success: true, message: id ? "Saved." : "Product added." };
}

export async function loadStarterProducts(): Promise<FormState> {
  await requireAdmin();
  const count = await seedStarterProducts();
  if (!count) return { message: "Products are already loaded." };
  updateTag(PRODUCTS_TAG);
  return { success: true, message: `${count} products loaded.` };
}

const next = { NEW: "PROCESSING", PROCESSING: "READY", READY: "COMPLETED" } as const;

/** Moves an order one step forward: received, being prepared, ready, completed. */
export async function advanceOrder(data: FormData) {
  await requireAdmin();
  const order = await db.order.findUnique({ where: { id: text(data, "id") } });
  if (!order || !(order.status in next)) return;
  await db.order.update({
    where: { id: order.id },
    data: { status: next[order.status as keyof typeof next] },
  });
  revalidatePath("/admin/orders");
}

export async function markOrderPaid(data: FormData) {
  await requireAdmin();
  await db.order.updateMany({
    where: { id: text(data, "id"), paymentStatus: "UNPAID", status: { not: "CANCELLED" } },
    data: { paymentStatus: "PAID" },
  });
  revalidatePath("/admin/orders");
}

/** Cancels an order and puts its items back into stock. */
export async function cancelOrder(data: FormData) {
  await requireAdmin();
  const cancelled = await db.$transaction(async (tx) => {
    const order = await tx.order.findUnique({
      where: { id: text(data, "id") },
      include: { items: true },
    });
    if (!order || order.status === "CANCELLED" || order.status === "COMPLETED") return null;
    for (const item of order.items) {
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { increment: item.quantity } },
      });
    }
    return tx.order.update({
      where: { id: order.id },
      data: { status: "CANCELLED", cancelledAt: new Date() },
      include: { items: true },
    });
  });
  if (!cancelled) return;
  updateTag(PRODUCTS_TAG);
  after(() => sendOrderCancelled(cancelled));
  revalidatePath("/admin/orders");
}

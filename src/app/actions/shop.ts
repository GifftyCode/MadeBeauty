"use server";

import { randomBytes } from "node:crypto";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { shopRules } from "@/config/shop";
import { db } from "@/lib/db";
import { sendAdminNewOrder, sendOrderConfirmation } from "@/lib/order-emails";
import { PRODUCTS_TAG, seedStarterProducts } from "@/lib/products";
import { getCurrentUser } from "@/lib/session";
import {
  checkEmail,
  checkName,
  checkPhone,
  collectErrors,
  text,
  type FormState,
} from "@/lib/validation";

const CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const reference = () =>
  "OR-" + Array.from(randomBytes(6), (b) => CHARS[b % CHARS.length]).join("");

class StockError extends Error {}

function parseCart(raw: string) {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0 || parsed.length > 30) return null;
    const lines = new Map<string, number>();
    for (const line of parsed) {
      const quantity = Number(line?.quantity);
      if (
        typeof line?.slug !== "string" ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > shopRules.maxPerItem
      ) {
        return null;
      }
      lines.set(line.slug, quantity);
    }
    return lines;
  } catch {
    return null;
  }
}

export async function placeOrder(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  if (text(data, "website")) return { message: "Something went wrong." };

  const name = text(data, "name");
  const email = text(data, "email").toLowerCase();
  const phone = text(data, "phone");
  const delivery = text(data, "fulfilment") === "DELIVERY";
  const address = text(data, "address").slice(0, 300);
  const notes = text(data, "notes").slice(0, 300);
  const values = { name, email, phone, fulfilment: delivery ? "DELIVERY" : "PICKUP", address, notes };

  const errors = collectErrors({
    name: checkName(name),
    email: checkEmail(email),
    phone: checkPhone(phone),
    address: delivery && address.length < 8 ? "Enter your full delivery address." : undefined,
  });
  if (errors) return { errors, values };

  const cart = parseCart(text(data, "cart"));
  if (!cart) return { message: "Your cart is empty.", values };

  const open = await db.order.count({
    where: { email, status: { in: ["NEW", "PROCESSING", "READY"] } },
  });
  if (open >= shopRules.maxOpenOrdersPerEmail) {
    return { message: "You have several open orders already. Please call us to add more.", values };
  }

  const find = () =>
    db.product.findMany({ where: { slug: { in: [...cart.keys()] }, active: true } });
  let products = await find();
  if (products.length !== cart.size && (await seedStarterProducts())) products = await find();
  if (products.length !== cart.size) {
    return { message: "Some items are no longer available. Please review your cart.", values };
  }

  const subtotal = products.reduce((sum, p) => sum + p.price * (cart.get(p.slug) ?? 0), 0);
  const deliveryFee = delivery ? shopRules.deliveryFee : 0;
  const user = await getCurrentUser();
  const token = randomBytes(24).toString("base64url");

  let order;
  try {
    order = await db.$transaction(async (tx) => {
      for (const product of products) {
        const quantity = cart.get(product.slug) ?? 0;
        // Only succeeds while enough is in stock, so two buyers cannot take the last one.
        const taken = await tx.product.updateMany({
          where: { id: product.id, stock: { gte: quantity } },
          data: { stock: { decrement: quantity } },
        });
        if (taken.count !== 1) throw new StockError(product.name);
      }
      return tx.order.create({
        data: {
          reference: reference(),
          token,
          fulfilment: delivery ? "DELIVERY" : "PICKUP",
          subtotal,
          deliveryFee,
          total: subtotal + deliveryFee,
          name,
          email,
          phone,
          address: delivery ? address : null,
          notes: notes || null,
          userId: user?.id,
          items: {
            create: products.map((p) => ({
              productId: p.id,
              name: p.name,
              size: p.size,
              price: p.price,
              quantity: cart.get(p.slug) ?? 0,
            })),
          },
        },
        include: { items: true },
      });
    });
  } catch (error) {
    if (error instanceof StockError) {
      updateTag(PRODUCTS_TAG);
      return {
        message: `Sorry, there is not enough ${error.message} left. Please lower the quantity or remove it.`,
        values,
      };
    }
    console.error(error);
    return { message: "We could not place your order. Please try again.", values };
  }

  updateTag(PRODUCTS_TAG);
  const placed = order;
  after(async () => {
    await Promise.all([sendOrderConfirmation(placed), sendAdminNewOrder(placed)]);
  });
  redirect(`/order/${placed.token}?new=1`);
}

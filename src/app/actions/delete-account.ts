"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { siteConfig } from "@/config/site";
import { layout } from "@/lib/booking-emails";
import { sendCancellation } from "@/lib/booking-emails";
import { db } from "@/lib/db";
import { ownedBy, personRef } from "@/lib/data-rights";
import { sendMail } from "@/lib/mail";
import { sendOrderCancelled } from "@/lib/order-emails";
import { verifyPassword } from "@/lib/password";
import { PRODUCTS_TAG } from "@/lib/products";
import { REVIEWS_TAG } from "@/lib/reviews";
import { destroySession, requireUser } from "@/lib/session";
import type { FormState } from "@/lib/validation";

const GONE = "Deleted customer";

/**
 * Deletes the account. Pending appointments and orders are cancelled, and the
 * personal details on every past record are removed. The records themselves
 * stay, without a name, so the spa's accounts remain complete.
 */
export async function deleteAccount(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  const current = await requireUser();
  if (current.role === "ADMIN") {
    return { message: "Administrator accounts cannot be deleted here. Please ask another administrator." };
  }
  if (data.get("confirm") !== "on") return { message: "Please tick the box to confirm." };

  const user = await db.user.findUniqueOrThrow({ where: { id: current.id } });
  const password = String(data.get("password") ?? "");
  if (password.length > 128 || !(await verifyPassword(password, user.passwordHash))) {
    return { errors: { password: "That is not your password." } };
  }

  const owned = ownedBy(user);
  const now = new Date();

  const result = await db.$transaction(async (tx) => {
    const futureBookings = await tx.booking.findMany({
      where: { AND: [owned, { status: "CONFIRMED", startsAt: { gt: now } }] },
    });
    for (const booking of futureBookings) {
      await tx.booking.update({
        where: { id: booking.id },
        data: { status: "CANCELLED", cancelledAt: now, cancelledBy: "customer" },
      });
    }

    const openOrders = await tx.order.findMany({
      where: { AND: [owned, { status: { in: ["NEW", "PROCESSING", "READY"] } }] },
      include: { items: true },
    });
    for (const order of openOrders) {
      for (const item of order.items) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { increment: item.quantity } },
        });
      }
      await tx.order.update({
        where: { id: order.id },
        data: { status: "CANCELLED", cancelledAt: now },
      });
    }

    // Remove personal details from every record, and retire the emailed links.
    const bookings = await tx.booking.findMany({ where: owned, select: { id: true } });
    // A review is the person's own words and name, so it goes entirely.
    await tx.review.deleteMany({ where: { bookingId: { in: bookings.map(({ id }) => id) } } });
    for (const { id } of bookings) {
      await tx.booking.update({
        where: { id },
        data: {
          name: GONE,
          email: `deleted-${id}@invalid.example`,
          phone: "",
          notes: null,
          userId: null,
          token: randomBytes(24).toString("base64url"),
        },
      });
    }
    const orders = await tx.order.findMany({ where: owned, select: { id: true } });
    for (const { id } of orders) {
      await tx.order.update({
        where: { id },
        data: {
          name: GONE,
          email: `deleted-${id}@invalid.example`,
          phone: "",
          address: null,
          notes: null,
          userId: null,
          token: randomBytes(24).toString("base64url"),
        },
      });
    }

    if (user.emailVerifiedAt) await tx.subscriber.deleteMany({ where: { email: user.email } });

    await tx.user.delete({ where: { id: user.id } });
    await tx.dataRequest.create({
      data: {
        type: "DELETION",
        ref: personRef(user.email),
        details: `${bookings.length} bookings and ${orders.length} orders made anonymous; ${futureBookings.length} appointments and ${openOrders.length} orders cancelled`,
      },
    });
    return { futureBookings, openOrders };
  });

  updateTag(PRODUCTS_TAG);
  updateTag(REVIEWS_TAG);
  revalidatePath("/");
  const { name, email } = user;
  after(async () => {
    for (const booking of result.futureBookings) await sendCancellation({ ...booking, status: "CANCELLED" }, "customer");
    for (const order of result.openOrders) await sendOrderCancelled({ ...order, status: "CANCELLED" });
    await sendMail({
      to: email,
      subject: `Your ${siteConfig.name} account has been deleted`,
      html: layout({
        heading: "Your account has been deleted",
        intro: `Goodbye, ${name.split(" ")[0]}. We have deleted your account and removed your personal details from our records.`,
        rows: [],
        footer: `If you did not ask for this, please call ${siteConfig.phones[0].label} straight away.`,
      }),
      text: `Your ${siteConfig.name} account has been deleted and your personal details removed. If you did not ask for this, call ${siteConfig.phones[0].label} straight away.`,
    });
  });

  await destroySession();
  redirect("/account-deleted");
}

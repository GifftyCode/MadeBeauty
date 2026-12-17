import "server-only";
import { createHash } from "node:crypto";
import { db } from "./db";

/** A short, one-way code for an email address. It cannot be turned back into the address. */
export const personRef = (email: string) =>
  createHash("sha256").update(email.toLowerCase()).digest("hex").slice(0, 8);

type Person = { id: string; email: string; emailVerifiedAt: Date | null };

/**
 * Records that belong to this person: those linked to their account, and, once
 * their email is confirmed as theirs, those made as a guest with the same email.
 */
export const ownedBy = (person: Person) => ({
  OR: [{ userId: person.id }, ...(person.emailVerifiedAt ? [{ email: person.email }] : [])],
});

export async function exportPersonalData(userId: string) {
  const user = await db.user.findUniqueOrThrow({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      emailVerifiedAt: true,
      termsAcceptedAt: true,
      marketingConsent: true,
      marketingConsentAt: true,
      createdAt: true,
    },
  });

  const newsletter = user.emailVerifiedAt
    ? await db.subscriber.findUnique({ where: { email: user.email }, select: { email: true, createdAt: true } })
    : null;

  const [bookings, orders] = await Promise.all([
    db.booking.findMany({
      where: ownedBy(user),
      orderBy: { startsAt: "asc" },
      select: {
        reference: true,
        treatmentName: true,
        startsAt: true,
        endsAt: true,
        status: true,
        price: true,
        name: true,
        email: true,
        phone: true,
        notes: true,
        createdAt: true,
        review: {
          select: { rating: true, text: true, displayName: true, canPublish: true, showTreatment: true, createdAt: true },
        },
      },
    }),
    db.order.findMany({
      where: ownedBy(user),
      orderBy: { createdAt: "asc" },
      select: {
        reference: true,
        status: true,
        paymentStatus: true,
        fulfilment: true,
        subtotal: true,
        deliveryFee: true,
        total: true,
        name: true,
        email: true,
        phone: true,
        address: true,
        notes: true,
        createdAt: true,
        items: { select: { name: true, size: true, price: true, quantity: true } },
      },
    }),
  ]);

  const { id: _id, ...account } = user;
  void _id;
  return { exportedAt: new Date().toISOString(), account, newsletter, bookings, orders };
}

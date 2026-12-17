import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { logout } from "@/app/actions/auth";
import { PasswordForm, ProfileForm } from "@/components/auth/AccountForms";
import { DeleteAccountForm } from "@/components/auth/DataRightsForms";
import { VerifyBanner } from "@/components/auth/RecoveryForms";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { formatNaira } from "@/lib/money";
import { formatDay, formatTime } from "@/lib/time";

export const metadata: Metadata = {
  title: "My Account",
  robots: { index: false },
};

export default function AccountPage() {
  return (
    <section className="min-h-[60vh] bg-cream py-12 lg:py-20">
      <Container className="max-w-5xl">
        <Suspense fallback={<p className="text-muted">Loading your account…</p>}>
          <Dashboard />
        </Suspense>
      </Container>
    </section>
  );
}

const card = "rounded-4xl bg-white p-7 shadow-sm sm:p-9";
const title = "font-display text-3xl font-semibold text-espresso-900";

async function Dashboard() {
  const user = await requireUser();
  const since = new Intl.DateTimeFormat("en-NG", {
    month: "long",
    year: "numeric",
  }).format(user.createdAt);
  const orders = await db.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 5,
  });
  const upcoming = await db.booking.findMany({
    where: { userId: user.id, status: "CONFIRMED", startsAt: { gte: new Date() } },
    orderBy: { startsAt: "asc" },
    take: 5,
  });

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-clay-800 uppercase">
            Member since {since}
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">
            Welcome, {user.name.split(" ")[0]}
          </h1>
        </div>
        <div className="flex flex-wrap gap-3">
          {user.role === "ADMIN" && (
            <ButtonLink href="/admin" variant="dark">
              Admin
            </ButtonLink>
          )}
          <form action={logout}>
            <Button type="submit" variant="outline">
              Sign out
            </Button>
          </form>
        </div>
      </div>

      {!user.emailVerifiedAt && <VerifyBanner />}

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className={card}>
          <h2 className={title}>Appointments</h2>
          {upcoming.length ? (
            <ul className="mt-4 divide-y divide-line">
              {upcoming.map((booking) => (
                <li key={booking.id} className="py-3">
                  <Link
                    href={`/booking/${booking.token}`}
                    className="font-semibold text-clay-800"
                  >
                    {booking.treatmentName}
                  </Link>
                  <p className="text-sm text-muted">
                    {formatDay(booking.startsAt)}, {formatTime(booking.startsAt)}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 leading-7 text-muted">
              You have no upcoming appointments.
            </p>
          )}
          <ButtonLink href="/book" className="mt-6">
            Book an appointment
          </ButtonLink>
        </div>

        <div className={card}>
          <h2 className={title}>Orders</h2>
          {orders.length ? (
            <ul className="mt-4 divide-y divide-line">
              {orders.map((order) => (
                <li key={order.id} className="py-3">
                  <Link href={`/order/${order.token}`} className="font-semibold text-clay-800">
                    {order.reference}
                  </Link>
                  <p className="text-sm text-muted">
                    {formatNaira(order.total)} · {order.status.toLowerCase()}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 leading-7 text-muted">
              You have not placed an order yet.
            </p>
          )}
          <ButtonLink href="/shop" variant="outline" className="mt-6">
            Visit the shop
          </ButtonLink>
        </div>

        <div className={card}>
          <h2 className={`${title} mb-6`}>Your details</h2>
          <ProfileForm user={user} />
        </div>

        <div className={card}>
          <h2 className={`${title} mb-6`}>Password</h2>
          <PasswordForm />
        </div>

        <div className={card}>
          <h2 className={title}>Your data</h2>
          <p className="mt-3 mb-6 leading-7 text-muted">
            Download everything we hold about you: your details, appointments
            and orders.
          </p>
          <ButtonLink href="/account/export" prefetch={false} variant="outline" download>
            Download my data
          </ButtonLink>
        </div>

        {user.role !== "ADMIN" && (
          <div className={card}>
            <h2 className={title}>Delete my account</h2>
            <p className="mt-3 mb-6 leading-7 text-muted">
              This removes your account and your personal details from our
              records. Upcoming appointments and open orders are cancelled.
              Past records are kept without your name or contact details.
            </p>
            <DeleteAccountForm />
          </div>
        )}
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { logout } from "@/app/actions/auth";
import { PasswordForm, ProfileForm } from "@/components/auth/AccountForms";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { requireUser } from "@/lib/session";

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
  const bookingMessage = encodeURIComponent(
    `Hello, my name is ${user.name}. I would like to book an appointment.`,
  );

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

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className={card}>
          <h2 className={title}>Appointments</h2>
          <p className="mt-3 leading-7 text-muted">
            Online booking is coming soon. For now, message us and we will
            arrange your visit.
          </p>
          <ButtonLink
            href={`${siteConfig.whatsapp}?text=${bookingMessage}`}
            className="mt-6"
          >
            Book on WhatsApp
          </ButtonLink>
        </div>

        <div className={card}>
          <h2 className={title}>Treatments and products</h2>
          <p className="mt-3 leading-7 text-muted">
            See what we offer and what would suit you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/services" variant="outline">
              Treatments
            </ButtonLink>
            <ButtonLink href="/shop" variant="outline">
              Shop
            </ButtonLink>
          </div>
        </div>

        <div className={card}>
          <h2 className={`${title} mb-6`}>Your details</h2>
          <ProfileForm user={user} />
        </div>

        <div className={card}>
          <h2 className={`${title} mb-6`}>Password</h2>
          <PasswordForm />
        </div>
      </div>
    </>
  );
}

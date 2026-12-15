import { Suspense } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";

export default function AdminPage() {
  return (
    <Suspense fallback={<p className="text-muted">Loading…</p>}>
      <Overview />
    </Suspense>
  );
}

async function Overview() {
  const admin = await requireAdmin();
  const [active, hidden, customers] = await Promise.all([
    db.treatment.count({ where: { active: true } }),
    db.treatment.count({ where: { active: false } }),
    db.user.count({ where: { role: "CUSTOMER" } }),
  ]);
  const stats = [
    { label: "Treatments on the website", value: active },
    { label: "Treatments hidden", value: hidden },
    { label: "Registered customers", value: customers },
  ];

  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">
        Hello, {admin.name.split(" ")[0]}
      </h1>
      <dl className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-3xl bg-white p-6 shadow-sm">
            <dd className="font-display text-5xl font-semibold text-espresso-900">
              {stat.value}
            </dd>
            <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
          </div>
        ))}
      </dl>
      <div className="mt-8">
        <ButtonLink href="/admin/treatments">Manage treatments</ButtonLink>
      </div>
    </>
  );
}

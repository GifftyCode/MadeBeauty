import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ImportForm,
  StarterButton,
  TreatmentForm,
} from "@/components/admin/TreatmentForms";
import { serviceCategories } from "@/config/services";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Treatments" };

export default function AdminTreatmentsPage() {
  return (
    <Suspense fallback={<p className="text-muted">Loading…</p>}>
      <Treatments />
    </Suspense>
  );
}

const card = "rounded-4xl bg-white p-6 shadow-sm sm:p-8";

async function Treatments() {
  await requireAdmin();
  const rows = await db.treatment.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });

  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">
        Treatments
      </h1>
      <p className="mt-3 max-w-2xl leading-7 text-muted">
        What you change here appears on the website and in the booking form.
        The duration decides how long a booking blocks a room.
      </p>

      {rows.length === 0 && (
        <div className={`${card} mt-8`}>
          <h2 className="font-display text-2xl font-semibold">Nothing here yet</h2>
          <p className="mt-2 mb-5 text-muted">
            The website is showing its built-in starter list. Load it here to
            start editing it.
          </p>
          <StarterButton />
        </div>
      )}

      <div className={`${card} mt-8`}>
        <h2 className="mb-5 font-display text-2xl font-semibold">Add a treatment</h2>
        <TreatmentForm />
      </div>

      {serviceCategories.map((category) => {
        const items = rows.filter((row) => row.categoryId === category.id);
        if (!items.length) return null;
        return (
          <section key={category.id} className="mt-10">
            <h2 className="font-display text-3xl font-semibold text-espresso-900">
              {category.title}
            </h2>
            <ul className="mt-4 space-y-4">
              {items.map((row) => (
                <li key={row.id} className={card}>
                  {!row.active && (
                    <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-clay-800 uppercase">
                      Hidden from the website
                    </p>
                  )}
                  <TreatmentForm treatment={row} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <div className={`${card} mt-12`}>
        <h2 className="font-display text-2xl font-semibold">Upload a list</h2>
        <p className="mt-2 mb-5 text-sm leading-7 text-muted">
          Use a CSV file (you can save one from Excel or Google Sheets) with
          the columns <strong>name, category, minutes, price, summary</strong>.
          Treatments with a matching name are updated; new ones are added.
          Category is one of:{" "}
          {serviceCategories.map((category) => category.title).join(", ")}.
        </p>
        <ImportForm />
      </div>
    </>
  );
}

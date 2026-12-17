import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { deleteGalleryItem, setGalleryPublished } from "@/app/actions/gallery";
import { GalleryForm } from "@/components/admin/GalleryForm";
import { CompareSlider } from "@/components/home/CompareSlider";
import { Button } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { galleryPhoto } from "@/lib/gallery";

export const metadata: Metadata = { title: "Before and after" };

export default function AdminGalleryPage() {
  return (
    <Suspense fallback={<p className="text-muted">Loading…</p>}>
      <Gallery />
    </Suspense>
  );
}

const card = "rounded-4xl bg-white p-6 shadow-sm sm:p-8";

async function Gallery() {
  await connection();
  await requireAdmin();
  const rows = await db.galleryItem.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, treatment: true, published: true },
  });

  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">Before and after</h1>
      <p className="mt-3 max-w-2xl leading-7 text-muted">
        New photos are private until you choose to show them. The homepage shows
        the six you published most recently, and hides the section when there
        are none. If a client withdraws their consent, delete their photos here.
      </p>

      <div className={`${card} mt-8`}>
        <h2 className="mb-5 font-display text-2xl font-semibold">Add a pair</h2>
        <GalleryForm />
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2">
        {rows.map((row) => (
          <li key={row.id} className={card}>
            <p className="text-xs font-semibold tracking-[0.14em] text-clay-800 uppercase">
              {row.published ? "On the website" : "Private"}
            </p>
            <h2 className="mt-1 mb-4 font-display text-2xl font-semibold text-espresso-900">{row.treatment}</h2>
            <CompareSlider
              treatment={row.treatment}
              before={galleryPhoto(row.id, "before")}
              after={galleryPhoto(row.id, "after")}
            />
            <form action={setGalleryPublished} className="mt-5">
              <input type="hidden" name="id" value={row.id} />
              <input type="hidden" name="published" value={String(!row.published)} />
              <Button type="submit" variant={row.published ? "outline" : undefined}>
                {row.published ? "Hide from website" : "Show on website"}
              </Button>
            </form>
            <details className="mt-3">
              <summary className="min-h-11 cursor-pointer py-3 text-sm text-clay-800">Delete these photos</summary>
              <form action={deleteGalleryItem} className="space-y-4">
                <input type="hidden" name="id" value={row.id} />
                <label className="flex gap-3 text-sm text-espresso-700">
                  <input type="checkbox" name="confirm" required className="mt-0.5 size-4 accent-clay-700" />
                  I want to delete both photos for good.
                </label>
                <Button type="submit" variant="dark">Delete</Button>
              </form>
            </details>
          </li>
        ))}
      </ul>
    </>
  );
}

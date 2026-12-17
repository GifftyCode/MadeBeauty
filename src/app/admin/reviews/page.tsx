import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { approveReview, hideReview } from "@/app/actions/reviews";
import { Button } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin";
import type { Prisma } from "@/generated/prisma/client";
import { db } from "@/lib/db";
import { formatDay } from "@/lib/time";

export const metadata: Metadata = { title: "Reviews" };

const views = { waiting: "Waiting", shown: "On the website", other: "Private or hidden" } as const;
type View = keyof typeof views;

const filters: Record<View, Prisma.ReviewWhereInput> = {
  waiting: { status: "PENDING", canPublish: true },
  shown: { status: "APPROVED", canPublish: true },
  other: { OR: [{ status: "HIDDEN" }, { canPublish: false }] },
};

export default function AdminReviewsPage({ searchParams }: PageProps<"/admin/reviews">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading…</p>}>
      <Reviews searchParams={searchParams} />
    </Suspense>
  );
}

async function Reviews({ searchParams }: Pick<PageProps<"/admin/reviews">, "searchParams">) {
  await connection();
  await requireAdmin();
  const asked = (await searchParams).view;
  const view: View = asked === "shown" || asked === "other" ? asked : "waiting";
  const rows = await db.review.findMany({
    where: filters[view],
    include: { booking: { select: { treatmentName: true, reference: true } } },
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">Reviews</h1>
      <p className="mt-3 max-w-2xl leading-7 text-muted">
        Guests are asked for a review when you mark their appointment completed.
        Nothing appears on the website until you approve it. The homepage shows
        the six you approved most recently.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {(Object.keys(views) as View[]).map((key) => (
          <Link
            key={key}
            href={`/admin/reviews?view=${key}`}
            aria-current={key === view ? "page" : undefined}
            className="flex min-h-11 items-center rounded-full border border-clay-300 px-5 text-sm aria-[current=page]:border-clay-700 aria-[current=page]:bg-clay-700 aria-[current=page]:text-ivory"
          >
            {views[key]}
          </Link>
        ))}
      </div>

      {rows.length === 0 ? (
        <p className="mt-8 text-muted">Nothing here yet.</p>
      ) : (
        <ul className="mt-8 space-y-4">
          {rows.map((review) => (
            <li key={review.id} className="rounded-4xl bg-white p-6 shadow-sm sm:p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-clay-800 uppercase">
                {review.rating} out of 5 · {review.status === "HIDDEN" ? "Hidden" : !review.canPublish ? "Private" : review.status === "APPROVED" ? "On the website" : "Waiting"}
              </p>
              <blockquote className="mt-3 leading-8 whitespace-pre-line text-espresso-900">
                {review.text}
              </blockquote>
              <p className="mt-3 text-sm text-muted">
                {review.displayName} · {review.booking.treatmentName} · {review.booking.reference} · {formatDay(review.createdAt)}
              </p>
              <p className="mt-1 text-sm text-muted">
                {!review.canPublish
                  ? "The guest sent this to you privately, so it cannot be shown on the website."
                  : review.showTreatment
                    ? "The guest agreed to the treatment being named."
                    : "The treatment will not be named on the website."}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {review.canPublish && review.status !== "APPROVED" && (
                  <form action={approveReview}>
                    <input type="hidden" name="id" value={review.id} />
                    <Button type="submit">Show on website</Button>
                  </form>
                )}
                {review.status !== "HIDDEN" && (
                  <form action={hideReview}>
                    <input type="hidden" name="id" value={review.id} />
                    <Button type="submit" variant="outline">Hide</Button>
                  </form>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

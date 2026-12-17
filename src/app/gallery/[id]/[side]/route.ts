import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";

/**
 * Serves one side of a before-and-after pair. Until the pair is published,
 * only an administrator can see it. Never cached for long, so hiding or
 * deleting a pair takes effect at once.
 */
export async function GET(_request: Request, { params }: RouteContext<"/gallery/[id]/[side]">) {
  const { id, side } = await params;
  if (side !== "before" && side !== "after") return new Response("Not found", { status: 404 });

  const item = await db.galleryItem.findUnique({ where: { id }, select: { published: true } });
  if (!item || (!item.published && (await getCurrentUser())?.role !== "ADMIN")) {
    return new Response("Not found", { status: 404 });
  }

  const photo = await db.galleryItem.findUnique({
    where: { id },
    select: { beforeData: side === "before", afterData: side === "after" },
  });
  const data = side === "before" ? photo?.beforeData : photo?.afterData;
  if (!data) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

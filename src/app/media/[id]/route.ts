import { db } from "@/lib/db";

/** Serves a picture uploaded from the admin. A picture never changes once saved. */
export async function GET(_request: Request, { params }: RouteContext<"/media/[id]">) {
  const media = await db.media.findUnique({ where: { id: (await params).id } });
  if (!media) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(media.data), {
    headers: {
      "Content-Type": media.mime,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

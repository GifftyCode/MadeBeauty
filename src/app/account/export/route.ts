import { db } from "@/lib/db";
import { exportPersonalData, personRef } from "@/lib/data-rights";
import { getCurrentUser } from "@/lib/session";

/** Downloads everything held about the signed-in person, as a JSON file. */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return new Response("Please sign in.", { status: 401 });

  const data = await exportPersonalData(user.id);
  await db.dataRequest.create({
    data: {
      type: "EXPORT",
      ref: personRef(user.email),
      details: `${data.bookings.length} bookings, ${data.orders.length} orders`,
    },
  });

  const day = new Date().toISOString().slice(0, 10);
  return new Response(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="madebeauty-my-data-${day}.json"`,
      "Cache-Control": "private, no-store",
    },
  });
}

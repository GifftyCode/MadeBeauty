import { calendarEvent } from "@/lib/booking-emails";
import { db } from "@/lib/db";
import { buildIcs } from "@/lib/ics";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/booking/[token]/calendar.ics">,
) {
  const { token } = await params;
  const booking = await db.booking.findUnique({ where: { token } });
  if (!booking) return new Response("Not found", { status: 404 });

  return new Response(buildIcs(calendarEvent(booking)), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="appointment.ics"',
      "Cache-Control": "private, no-store",
    },
  });
}

import { db } from "@/lib/db";
import { unsubscribeUrl } from "@/lib/newsletter-emails";
import { getCurrentUser } from "@/lib/session";

/** Quotes a value, and stops spreadsheet programs reading it as a formula. */
const cell = (value: string) =>
  `"${(/^[=+\-@\t\r]/.test(value) ? `'${value}` : value).replace(/"/g, '""')}"`;

export async function GET() {
  const user = await getCurrentUser();
  if (user?.role !== "ADMIN") return new Response("Not found", { status: 404 });

  const rows = await db.subscriber.findMany({ orderBy: { createdAt: "asc" } });
  const lines = [
    "email,joined,unsubscribe_link",
    ...rows.map((row) =>
      [row.email, row.createdAt.toISOString().slice(0, 10), unsubscribeUrl(row.token)].map(cell).join(","),
    ),
  ];
  return new Response(lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="madebeauty-subscribers.csv"',
      "Cache-Control": "private, no-store",
    },
  });
}

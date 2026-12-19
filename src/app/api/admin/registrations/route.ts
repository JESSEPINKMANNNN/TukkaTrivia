import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { listEvents, listRegistrations } from "@/lib/data";
import type { RegistrationStatus } from "@/lib/types";

function escapeCsv(value: unknown): string {
  const str = String(value ?? "");
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const eventId = searchParams.get("eventId") || undefined;
  const status = (searchParams.get("status") || undefined) as RegistrationStatus | undefined;
  const format = searchParams.get("format");

  const registrations = listRegistrations({ eventId, status });
  const events = listEvents({ includeAllStatuses: true, includePast: true });
  const eventMap = new Map(events.map((e) => [e.id, e.title]));

  if (format === "csv") {
    const header = [
      "ID",
      "Event",
      "Name",
      "Email",
      "WhatsApp",
      "Type",
      "Team Name",
      "Participants",
      "Status",
      "Notes",
      "Created At",
    ].join(",");

    const rows = registrations.map((r) =>
      [
        r.id,
        eventMap.get(r.eventId) || r.eventId,
        r.fullName,
        r.email,
        r.whatsapp,
        r.registrationType,
        r.teamName,
        r.participantCount,
        r.status,
        r.adminNotes,
        r.createdAt,
      ]
        .map(escapeCsv)
        .join(",")
    );

    const csv = [header, ...rows].join("\n");
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="tukkatrivia-registrations.csv"`,
      },
    });
  }

  return NextResponse.json({ registrations });
}

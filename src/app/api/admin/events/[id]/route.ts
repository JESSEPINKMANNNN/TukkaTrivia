import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { deleteEvent, updateEvent } from "@/lib/data";
import type { EventStatus } from "@/lib/types";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const patch: Record<string, unknown> = {};
  const allowed = [
    "title",
    "theme",
    "category",
    "description",
    "venueId",
    "startTime",
    "durationMinutes",
    "pricePkr",
    "priceLabel",
    "capacity",
    "teamSizeMin",
    "teamSizeMax",
    "imageUrl",
    "cancellationPolicy",
    "status",
    "isDemo",
  ];
  for (const key of allowed) {
    if (key in body) patch[key] = body[key];
  }
  if (patch.status && !["draft", "published", "cancelled", "past"].includes(patch.status as string)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const updated = updateEvent(id, patch as { status?: EventStatus });
  if (!updated) return NextResponse.json({ error: "Event not found" }, { status: 404 });
  return NextResponse.json({ event: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.role !== "admin") {
    return NextResponse.json({ error: "Only admins can delete events." }, { status: 403 });
  }

  const { id } = await context.params;
  const ok = deleteEvent(id);
  if (!ok) return NextResponse.json({ error: "Event not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}

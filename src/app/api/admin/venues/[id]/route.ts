import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { deleteVenue, updateVenue } from "@/lib/data";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const body = await request.json();
  const updated = updateVenue(id, body);
  if (!updated) return NextResponse.json({ error: "Venue not found" }, { status: 404 });
  return NextResponse.json({ venue: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.role !== "admin") {
    return NextResponse.json({ error: "Only admins can delete venues." }, { status: 403 });
  }

  const { id } = await context.params;
  const ok = deleteVenue(id);
  if (!ok) return NextResponse.json({ error: "Venue not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}

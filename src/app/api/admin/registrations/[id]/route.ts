import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { updateRegistration } from "@/lib/data";
import type { RegistrationStatus } from "@/lib/types";

const ALLOWED_STATUS: RegistrationStatus[] = ["pending", "confirmed", "waitlisted", "cancelled"];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const body = (await request.json()) as { status?: RegistrationStatus; adminNotes?: string };

  if (body.status && !ALLOWED_STATUS.includes(body.status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const updated = updateRegistration(id, {
    ...(body.status ? { status: body.status } : {}),
    ...(typeof body.adminNotes === "string" ? { adminNotes: body.adminNotes } : {}),
  });
  if (!updated) return NextResponse.json({ error: "Registration not found" }, { status: 404 });
  return NextResponse.json({ registration: updated });
}

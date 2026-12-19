import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { updatePrivateEventInquiry } from "@/lib/data";
import type { InquiryStatus } from "@/lib/types";

const ALLOWED: InquiryStatus[] = ["new", "contacted", "in_talks", "partnered", "declined"];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const body = (await request.json()) as { status?: InquiryStatus; notes?: string };
  if (body.status && !ALLOWED.includes(body.status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const updated = updatePrivateEventInquiry(id, {
    ...(body.status ? { status: body.status } : {}),
    ...(typeof body.notes === "string" ? { notes: body.notes } : {}),
  });
  if (!updated) return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
  return NextResponse.json({ inquiry: updated });
}

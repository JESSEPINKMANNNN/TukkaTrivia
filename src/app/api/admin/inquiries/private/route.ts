import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { listPrivateEventInquiries } from "@/lib/data";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ inquiries: listPrivateEventInquiries() });
}

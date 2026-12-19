import { NextResponse } from "next/server";
import { createPartnershipInquiry } from "@/lib/data";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { partnershipInquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (!checkRateLimit(`partner:${ip}`, 6, 60_000)) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = partnershipInquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      { error: "Please fix the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  if (parsed.data.website.trim() !== "") {
    return NextResponse.json({ ok: true, inquiry: { id: "ignored" } });
  }

  const inquiry = createPartnershipInquiry({
    cafeName: parsed.data.cafeName,
    contactPerson: parsed.data.contactPerson,
    email: parsed.data.email,
    whatsapp: parsed.data.whatsapp,
    location: parsed.data.location,
    instagram: parsed.data.instagram,
    capacity: parsed.data.capacity,
    message: parsed.data.message,
  });

  return NextResponse.json({ ok: true, inquiry }, { status: 201 });
}

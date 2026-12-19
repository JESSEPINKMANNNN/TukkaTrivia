import { NextResponse } from "next/server";
import { createPrivateEventInquiry } from "@/lib/data";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { privateEventInquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (!checkRateLimit(`private:${ip}`, 6, 60_000)) {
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

  const parsed = privateEventInquirySchema.safeParse(body);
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

  const inquiry = createPrivateEventInquiry({
    name: parsed.data.name,
    organization: parsed.data.organization,
    email: parsed.data.email,
    whatsapp: parsed.data.whatsapp,
    eventType: parsed.data.eventType,
    headcount: parsed.data.headcount,
    preferredDate: parsed.data.preferredDate,
    location: parsed.data.location,
    message: parsed.data.message,
  });

  return NextResponse.json({ ok: true, inquiry }, { status: 201 });
}

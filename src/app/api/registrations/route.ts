import { NextResponse } from "next/server";
import { createRegistration } from "@/lib/data";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { registrationSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (!checkRateLimit(`reg:${ip}`, 10, 60_000)) {
    return NextResponse.json(
      { error: "Too many attempts. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = registrationSchema.safeParse(body);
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

  // Honeypot triggered: pretend success silently
  if (parsed.data.website.trim() !== "") {
    return NextResponse.json({ ok: true, registration: { id: "ignored" } });
  }

  const result = createRegistration({
    eventId: parsed.data.eventId,
    fullName: parsed.data.fullName,
    email: parsed.data.email,
    whatsapp: parsed.data.whatsapp,
    registrationType: parsed.data.registrationType,
    teamName: parsed.data.teamName,
    participantCount: parsed.data.participantCount,
  });

  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  return NextResponse.json({ ok: true, registration: result.registration }, { status: 201 });
}

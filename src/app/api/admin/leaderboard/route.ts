import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { addLeaderboardEntry, listLeaderboard } from "@/lib/data";
import { leaderboardInputSchema } from "@/lib/validation";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ leaderboard: listLeaderboard() });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const parsed = leaderboardInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const entry = addLeaderboardEntry(parsed.data);
  return NextResponse.json({ entry }, { status: 201 });
}

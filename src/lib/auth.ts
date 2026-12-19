import crypto from "node:crypto";
import { cookies } from "next/headers";
import type { UserRole } from "@/lib/types";

const COOKIE_NAME = "tukka_admin_session";
const DEMO_PASSWORD = process.env.ADMIN_DEMO_PASSWORD || "tukka-admin-demo";
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET || "local-dev-secret-change-in-production-tukka";

export interface AdminSession {
  email: string;
  name: string;
  role: UserRole;
  exp: number;
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("base64url");
}

export function createSessionToken(session: Omit<AdminSession, "exp">): string {
  const full: AdminSession = {
    ...session,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  const encoded = Buffer.from(JSON.stringify(full)).toString("base64url");
  return `${encoded}.${sign(encoded)}`;
}

export function verifySessionToken(token: string | undefined): AdminSession | null {
  if (!token) return null;
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return null;
  const expected = sign(encoded);
  if (signature.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) {
    return null;
  }
  try {
    const data = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as AdminSession;
    if (Date.now() > data.exp) return null;
    if (data.role !== "admin" && data.role !== "staff") return null;
    return data;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  return verifySessionToken(cookieStore.get(COOKIE_NAME)?.value);
}

export function validateDemoCredentials(email: string, password: string): AdminSession | null {
  if (password !== DEMO_PASSWORD) return null;
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail) return null;
  return {
    email: cleanEmail,
    name: cleanEmail.includes("staff") ? "Staff Member" : "Admin User",
    role: cleanEmail.includes("staff") ? "staff" : "admin",
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
  };
}

export const ADMIN_COOKIE_NAME = COOKIE_NAME;

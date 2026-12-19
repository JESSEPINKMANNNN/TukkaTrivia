"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Loader2 } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export function AdminLoginForm({ isSupabaseConfigured }: { isSupabaseConfigured: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("admin@tukkatrivia.pk");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Sign in failed.");
        return;
      }
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-4 py-12 text-cream">
      <div className="w-full max-w-md rounded-3xl border-2 border-yellow bg-cream p-8 text-ink brutal-shadow-orange">
        <div className="flex items-center justify-between">
          <BrandLogo />
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-yellow">
            <Lock className="h-5 w-5" />
          </span>
        </div>

        <h1 className="mt-6 font-display text-3xl font-extrabold">Admin Sign In</h1>
        <p className="mt-1 text-sm text-muted">
          Manage Lahore events, registrations, inquiries, venues, and scores.
        </p>

        {!isSupabaseConfigured && (
          <div className="mt-4 rounded-xl border-2 border-ink bg-yellow/40 p-3.5 text-xs">
            <p className="font-bold text-ink">Local Demo Mode</p>
            <p className="mt-1 text-ink/80">
              Use email <code className="font-mono font-bold">admin@tukkatrivia.pk</code> (or{" "}
              <code className="font-mono font-bold">staff@tukkatrivia.pk</code>) and password{" "}
              <code className="font-mono font-bold">tukka-admin-demo</code>.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-xs font-bold text-ink">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-bold text-ink">Password</span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm"
            />
          </label>

          {error && (
            <p role="alert" className="rounded-xl border border-orange-deep bg-orange/15 px-3 py-2 text-xs font-bold text-ink">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-ink px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-yellow hover:bg-orange hover:text-cream transition-colors disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Sign In
          </button>
        </form>

        <Link
          href="/"
          className="mt-5 block text-center text-xs font-semibold text-muted hover:text-ink"
        >
          ← Back to public website
        </Link>
      </div>
    </div>
  );
}

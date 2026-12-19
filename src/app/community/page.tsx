import type { Metadata } from "next";
import Link from "next/link";
import { Award, Instagram, Trophy } from "lucide-react";
import { listLeaderboard } from "@/lib/data";
import { formatMonthLabel } from "@/lib/format";
import { SITE_CONFIG } from "@/lib/config";
import { DemoBadge } from "@/components/DemoBadge";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Community & Leaderboard",
  description:
    "Top TukkaTrivia teams, monthly rankings, and highlights from Lahore's live trivia community. Demo content labeled ahead of launch.",
};

export default function CommunityPage() {
  const entries = listLeaderboard();
  const months = Array.from(new Set(entries.map((e) => e.month))).sort().reverse();
  const hasDemo = entries.some((e) => e.isDemo);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-orange-deep">
              Rankings &amp; Winners
            </p>
            {hasDemo && <DemoBadge label="Demo Content — Sample Data" />}
          </div>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
            Lahore Trivia Community
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Every round earns bragging rights. The full community leaderboard and winning team photo
            gallery go live with real results in Phase 2 — sample data below previews how it works.
          </p>
        </div>

        <Link
          href="/events"
          className="inline-flex shrink-0 items-center justify-center rounded-full border-2 border-ink bg-yellow px-6 py-3 text-sm font-extrabold text-ink brutal-shadow-sm hover-lift"
        >
          Play to get ranked
        </Link>
      </header>

      {/* Podium for top 3 */}
      {entries.length >= 3 && (
        <section className="mb-12 grid grid-cols-1 gap-5 md:grid-cols-3 md:items-end">
          {/* 2nd */}
          <div className="rounded-3xl border-2 border-ink bg-cream-deep p-6 brutal-shadow-sm md:order-1">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-orange-deep">
              #2 · Runner-up
            </span>
            <p className="mt-3 font-display text-2xl font-extrabold text-ink">
              {entries[1].teamName}
            </p>
            <p className="text-xs text-muted">{entries[1].eventLabel}</p>
            <p className="mt-4 font-mono text-3xl font-bold text-ink">{entries[1].score} pts</p>
          </div>
          {/* 1st */}
          <div className="rounded-3xl border-2 border-ink bg-yellow p-7 brutal-shadow md:order-2 md:py-10">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-ink">
                <Trophy className="h-4 w-4" />
                #1 · Top Team
              </span>
              {entries[0].isDemo && <DemoBadge compact />}
            </div>
            <p className="mt-4 font-display text-3xl font-extrabold text-ink">
              {entries[0].teamName}
            </p>
            <p className="text-xs font-medium text-ink/80">{entries[0].eventLabel}</p>
            <p className="mt-5 font-mono text-4xl font-bold text-ink">{entries[0].score} pts</p>
          </div>
          {/* 3rd */}
          <div className="rounded-3xl border-2 border-ink bg-cream-deep p-6 brutal-shadow-sm md:order-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-muted">
              #3 · Third Place
            </span>
            <p className="mt-3 font-display text-2xl font-extrabold text-ink">
              {entries[2].teamName}
            </p>
            <p className="text-xs text-muted">{entries[2].eventLabel}</p>
            <p className="mt-4 font-mono text-3xl font-bold text-ink">{entries[2].score} pts</p>
          </div>
        </section>
      )}

      {/* Full monthly tables */}
      <div className="space-y-8">
        {months.map((month) => {
          const rows = entries.filter((e) => e.month === month);
          return (
            <section
              key={month}
              className="overflow-hidden rounded-3xl border-2 border-ink bg-cream brutal-shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink bg-ink px-6 py-4 text-cream">
                <h2 className="font-display text-xl font-extrabold flex items-center gap-2">
                  <Award className="h-5 w-5 text-yellow" />
                  {formatMonthLabel(month)}
                </h2>
                <span className="font-mono text-[11px] uppercase tracking-widest text-yellow">
                  {rows.length} teams ranked
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b-2 border-ink/15 bg-cream-deep font-mono text-[11px] uppercase tracking-wider text-muted">
                      <th className="px-6 py-3">Rank</th>
                      <th className="px-6 py-3">Team Name</th>
                      <th className="px-6 py-3">Night</th>
                      <th className="px-6 py-3 text-right">Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/15">
                    {rows.map((row, idx) => (
                      <tr key={row.id} className={idx === 0 ? "bg-yellow/20" : ""}>
                        <td className="px-6 py-4 font-mono font-bold text-ink">#{idx + 1}</td>
                        <td className="px-6 py-4 font-display text-base font-extrabold text-ink">
                          {row.teamName}{" "}
                          {row.isDemo && (
                            <span className="ml-2 align-middle">
                              <DemoBadge compact />
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-muted">{row.eventLabel}</td>
                        <td className="px-6 py-4 text-right font-mono text-base font-bold text-ink">
                          {row.score}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </div>

      {/* Photo gallery placeholder — honest pre-launch messaging */}
      <section className="mt-14 rounded-3xl border-2 border-ink bg-ink p-8 text-cream sm:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-yellow">
              Event Photo Gallery
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold">
              First launch-night photos dropping soon
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/80">
              We don&apos;t fake past crowds or stock party photos. Once our opening Lahore cafe
              nights wrap, winning team snapshots and highlight reels will live right here.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-3 text-sm font-extrabold text-ink hover:bg-orange hover:text-cream transition-colors"
            >
              <Instagram className="h-4 w-4" />
              Follow @tukkatrivia
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

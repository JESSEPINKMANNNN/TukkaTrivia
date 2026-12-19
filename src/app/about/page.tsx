import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Coffee, Flame, HeartHandshake, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About TukkaTrivia",
  description:
    "The story behind TukkaTrivia — turning ordinary Lahore evenings into lively, screen-free trivia nights at independent cafes.",
};

const PILLARS = [
  {
    icon: Flame,
    title: "Better evenings than scrolling",
    body: "Lahore loves going out, but plans usually stop at dinner and chai. We build nights that give friend groups something unforgettable to actually do together.",
  },
  {
    icon: Coffee,
    title: "Backing independent cafes",
    body: "Our favorite rooms are local coffee shops and independent restaurants. Trivia packs quiet weeknights and brings new communities through their doors.",
  },
  {
    icon: Sparkles,
    title: "Clever, never snobby",
    body: "In everyday Urdu and Punjabi, a tukka is a lucky guess. Around our tables, a confident wrong answer gets just as loud a cheer as a genius right one.",
  },
  {
    icon: HeartHandshake,
    title: "Built for real connection",
    body: "Come with five college friends or walk in solo and get matched with a table. Zero cliques, warm hosts, and phones face-down during rounds.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="border-b-2 border-ink bg-cream-deep dot-grid-light">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-orange-deep">
            Our Story · Lahore, Pakistan
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-ink sm:text-6xl">
            Lahore needed a better answer to{" "}
            <span className="inline-block -rotate-1 rounded-xl border-2 border-ink bg-yellow px-3 py-0.5">
              &ldquo;aaj kya plan hai?&rdquo;
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/85">
            TukkaTrivia started with a simple itch: too many great evenings ending with everyone
            staring at their phones across a cafe table. We&apos;re building a lively, recurring
            trivia culture across Lahore — part game show, part neighborhood hangout, all energy.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PILLARS.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-3xl border-2 border-ink bg-cream p-7 brutal-shadow-sm"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 border-ink bg-yellow">
                <Icon className="h-6 w-6 text-ink" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-extrabold text-ink">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{body}</p>
            </div>
          ))}
        </div>

        {/* Team section intentionally omitted until real team photos & bios are provided */}
        <div className="mt-14 rounded-3xl border-2 border-ink bg-ink p-8 text-cream sm:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
                Ready to grab a table or host a night?
              </h2>
              <p className="mt-3 text-sm text-cream/80 sm:text-base">
                Join our next Lahore trivia night, pitch your cafe, or book a private showdown for
                your team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/events"
                className="inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-3 text-sm font-extrabold text-ink hover:bg-orange hover:text-cream transition-colors"
              >
                Find a Night
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/partner"
                className="inline-flex items-center gap-2 rounded-full border-2 border-cream/50 px-6 py-3 text-sm font-bold text-cream hover:border-yellow hover:text-yellow transition-colors"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

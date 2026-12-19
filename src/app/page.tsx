import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Coffee,
  Flame,
  GraduationCap,
  Instagram,
  PartyPopper,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { listEvents, listLeaderboard, listVenues } from "@/lib/data";
import { SITE_CONFIG } from "@/lib/config";
import { TRIVIA_CATEGORIES } from "@/lib/types";
import { UpcomingEventsSection } from "@/components/UpcomingEventsSection";
import { DemoBadge } from "@/components/DemoBadge";

export const dynamic = "force-dynamic";

const MARQUEE_ITEMS = [
  "GULBERG",
  "DHA",
  "JOHAR TOWN",
  "MODEL TOWN",
  "GENERAL KNOWLEDGE",
  "MUSIC & POP CULTURE",
  "MOVIES & TV",
  "PAKISTANI CULTURE",
  "CRICKET & SPORTS",
  "FANDOM SPECIALS",
];

const HOW_IT_WORKS = [
  {
    num: "01",
    title: "Find your night",
    body: "Browse upcoming themes across Lahore cafes. Check the area, ticket price in PKR, and remaining seats — takes under 30 seconds.",
    accent: "bg-yellow",
  },
  {
    num: "02",
    title: "Bring your team",
    body: "Register solo or lock in a squad name. Our host team confirms your booking and shares manual payment details directly on WhatsApp.",
    accent: "bg-orange text-cream",
  },
  {
    num: "03",
    title: "Play & win",
    body: "Order coffee, debate wildly, submit your best tukka, and climb the monthly Lahore leaderboard for prizes and bragging rights.",
    accent: "bg-ink text-yellow",
  },
];

const CATEGORY_META = [
  { name: "General Knowledge", vibe: "Wild facts & tricky twists", tone: "bg-yellow text-ink", span: "lg:col-span-5" },
  { name: "Music & Pop Culture", vibe: "Coke Studio to global hits", tone: "bg-orange text-cream", span: "lg:col-span-4" },
  { name: "Movies & TV", vibe: "Sitcoms, dramas & plot twists", tone: "bg-cream text-ink", span: "lg:col-span-3" },
  { name: "Sports", vibe: "Cricket lore & match trivia", tone: "bg-cream-deep text-ink", span: "lg:col-span-3" },
  { name: "Pakistani Culture", vibe: "Nostalgia, food & Lahore", tone: "bg-yellow text-ink", span: "lg:col-span-4" },
  { name: "Harry Potter & Fandom", vibe: "Deep cuts for superfans", tone: "bg-ink-soft text-cream border-cream/30", span: "lg:col-span-5" },
  { name: "Special Themed Nights", vibe: "One-off seasonal showdowns", tone: "bg-orange text-cream", span: "lg:col-span-12" },
];

export default function HomePage() {
  const events = listEvents();
  const venues = listVenues();
  const areas = Array.from(new Set(venues.map((v) => v.area)));
  const leaderboard = listLeaderboard().slice(0, 5);

  return (
    <div>
      {/* 1. HERO — Full-bleed dark editorial band */}
      <section className="relative overflow-hidden border-b-2 border-ink bg-ink text-cream">
        <img
          src="/images/hero-trivia.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-90"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/30 md:via-ink/80 md:to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-3xl animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full border border-yellow/60 bg-yellow/15 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-yellow">
              <Sparkles className="h-3.5 w-3.5" />
              Live Cafe Trivia · Lahore, Pakistan
            </p>

            <h1 className="mt-6 font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              Good Friends.
              <br />
              <span className="text-yellow">Great Questions.</span>
              <br />
              Unforgettable Nights.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
              Swap another ordinary dinner plan for Lahore&apos;s liveliest trivia nights. Partner
              cafes, sharp hosts, loud tables, and lucky guesses (<span className="italic text-yellow">tukkas</span>) rewarded every round.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/events"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-yellow bg-yellow px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-ink brutal-shadow-orange hover-lift"
              >
                Find a Trivia Night
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/partner"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-cream/70 bg-ink/70 px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-cream transition-colors hover:border-yellow hover:text-yellow"
              >
                Partner With Us
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-cream/70">
              <span>All times PKT (UTC+5)</span>
              <span>•</span>
              <span>Priced in PKR</span>
              <span>•</span>
              <span>Manual WhatsApp confirmation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee energy divider */}
      <div className="overflow-hidden border-b-2 border-ink bg-yellow py-3 text-ink" aria-hidden="true">
        <div className="animate-marquee flex items-center gap-8 font-display text-sm font-extrabold uppercase tracking-widest sm:text-base">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-8 whitespace-nowrap">
              {item}
              <span className="h-2 w-2 rounded-full bg-orange" />
            </span>
          ))}
        </div>
      </div>

      {/* 2. UPCOMING EVENTS */}
      <section id="upcoming" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-orange-deep">
                Next on the mic
              </p>
              <DemoBadge label="Demo Schedule" compact />
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Upcoming Trivia Nights
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted">
            Pick an area, theme, or date. Seats are held once confirmed on WhatsApp — zero fake
            checkouts.
          </p>
        </div>

        <UpcomingEventsSection events={events} areas={areas} />
      </section>

      {/* 3. HOW IT WORKS — Editorial numbered rows */}
      <section className="border-y-2 border-ink bg-cream-deep dot-grid-light">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-orange-deep">
                No homework required
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
                How a Tukka Night Works
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Five lively rounds, a mic-holding host, cafe snacks on the table, and a room full
                of people actually putting their phones down.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y-2 divide-ink border-y-2 border-ink">
              {HOW_IT_WORKS.map((step) => (
                <div
                  key={step.num}
                  className="flex flex-col gap-4 py-8 sm:flex-row sm:items-start sm:gap-8"
                >
                  <span
                    className={`inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-ink font-display text-2xl font-extrabold brutal-shadow-sm ${step.accent}`}
                  >
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. TRIVIA CATEGORIES — Asymmetrical dark bento */}
      <section className="border-b-2 border-ink bg-ink text-cream dot-grid-dark">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-yellow">
                Pick your obsession
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                Every Crowd Has a Category
              </h2>
            </div>
            <p className="max-w-sm text-sm text-cream/70">
              {TRIVIA_CATEGORIES.length} rotating formats designed so every friend at the table
              gets a moment to shine.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {CATEGORY_META.map((cat) => (
              <Link
                key={cat.name}
                href={`/events?category=${encodeURIComponent(cat.name)}`}
                className={`group flex flex-col justify-between rounded-2xl border-2 border-ink p-6 transition-transform hover:-translate-y-1 ${cat.tone} ${cat.span} min-h-[140px]`}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl font-extrabold leading-tight tracking-tight">
                    {cat.name}
                  </h3>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mt-4 font-mono text-xs font-bold uppercase tracking-wider opacity-80">
                  {cat.vibe}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COMMUNITY — Split leaderboard snapshot + social highlights */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-orange-deep">
                    Monthly Rankings
                  </p>
                  <DemoBadge label="Demo Content" compact />
                </div>
                <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                  The Lahore Leaderboard
                </h2>
              </div>
              <Link
                href="/community"
                className="inline-flex items-center gap-1 text-sm font-bold text-ink underline decoration-2 underline-offset-4 hover:text-orange-deep"
              >
                Full board
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="overflow-hidden rounded-2xl border-2 border-ink bg-cream brutal-shadow">
              <div className="flex items-center justify-between border-b-2 border-ink bg-ink px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-widest text-yellow">
                <span>Rank · Team (Demo)</span>
                <span>Pts</span>
              </div>
              <ul className="divide-y-2 divide-ink/15">
                {leaderboard.map((entry, idx) => (
                  <li
                    key={entry.id}
                    className={`flex items-center justify-between gap-4 px-5 py-4 ${
                      idx === 0 ? "bg-yellow/35" : ""
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink font-mono text-sm font-bold ${
                          idx === 0
                            ? "bg-yellow text-ink"
                            : idx === 1
                              ? "bg-orange text-cream"
                              : "bg-cream-deep text-ink"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-display text-lg font-extrabold text-ink">
                          {entry.teamName}
                        </p>
                        <p className="truncate text-xs text-muted">{entry.eventLabel}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xl font-bold text-ink">{entry.score}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-3 text-xs text-muted">
              Sample rankings shown for preview. Real team scores replace this automatically once
              launch nights begin.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="rounded-2xl border-2 border-ink bg-ink p-7 text-cream brutal-shadow-yellow">
              <Trophy className="h-9 w-9 text-yellow" />
              <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight">
                Real Photos. Winning Moments. Zero Stock Cringe.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">
                As our first Lahore nights wrap up, winning team portraits, tie-breaker clips, and
                behind-the-scenes chaos drop straight onto Instagram, TikTok, and our Community page.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-yellow px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-ink hover:bg-orange hover:text-cream transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  Instagram
                </a>
                <a
                  href={SITE_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-cream hover:border-yellow hover:text-yellow transition-colors"
                >
                  TikTok
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border-2 border-ink bg-yellow p-5 brutal-shadow-sm">
                <Flame className="h-6 w-6 text-ink" />
                <p className="mt-3 font-display text-2xl font-extrabold text-ink">2–6</p>
                <p className="text-xs font-semibold text-ink/80">Players per team (or come solo)</p>
              </div>
              <div className="rounded-2xl border-2 border-ink bg-cream-deep p-5 brutal-shadow-sm">
                <Coffee className="h-6 w-6 text-orange-deep" />
                <p className="mt-3 font-display text-2xl font-extrabold text-ink">5 Rounds</p>
                <p className="text-xs font-semibold text-muted">Of clues, laughs &amp; wild wagers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CAFE PARTNERSHIP TEASER — High-converting yellow/black editorial split */}
      <section className="border-y-2 border-ink bg-yellow text-ink">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-cream px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest">
                For Cafe &amp; Restaurant Owners
              </p>
              <h2 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-5xl">
                Your Cafe.
                <br />
                Our Trivia.
                <br />
                <span className="text-orange-deep">Everyone Wins.</span>
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/85">
                Turn quiet Tuesday and Wednesday evenings into packed, high-energy recurring nights
                without adding stress to your staff.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border-2 border-ink bg-cream p-5">
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-orange-deep">
                    We Bring
                  </p>
                  <ul className="mt-3 space-y-2 text-sm font-semibold">
                    {["Original questions & rounds", "Energetic live host", "Promo & registrations"].map(
                      (item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-deep" />
                          {item}
                        </li>
                      )
                    )}
                  </ul>
                </div>
                <div className="rounded-2xl border-2 border-ink bg-cream p-5">
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink">
                    You Bring
                  </p>
                  <ul className="mt-3 space-y-2 text-sm font-semibold">
                    {["Tables & cozy space", "Food, coffee & vibe", "Your regulars (we bring new ones)"].map(
                      (item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                          {item}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              <Link
                href="/partner"
                className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-yellow brutal-shadow-sm hover-lift hover:bg-orange hover:text-cream"
              >
                Become a Partner
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border-2 border-ink bg-cream brutal-shadow">
                <img
                  src="/images/cafe-partner.svg"
                  alt="Editorial illustration of a lively packed cafe during trivia night"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PRIVATE EVENTS TEASER — Asymmetrical dark + orange */}
      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="overflow-hidden rounded-3xl border-2 border-yellow bg-ink-soft brutal-shadow-orange">
                <img
                  src="/images/private-event.svg"
                  alt="Editorial illustration of a private trivia showdown scoreboard"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-yellow">
                Private Bookings
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-5xl">
                Bring TukkaTrivia to Your Crowd
              </h2>
              <p className="mt-4 text-base leading-relaxed text-cream/80">
                Custom-written rounds, dedicated host, sound &amp; scoreboards — we turn company
                offsites, university nights, and milestone parties into events people talk about
                all week.
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { icon: Building2, label: "Corporate team-building" },
                  { icon: GraduationCap, label: "University societies" },
                  { icon: PartyPopper, label: "Birthdays & house parties" },
                  { icon: Users, label: "Brand activations" },
                ].map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-cream/20 bg-ink-soft px-4 py-3 text-sm font-semibold"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-yellow" />
                    {label}
                  </li>
                ))}
              </ul>

              <Link
                href="/private-events"
                className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-orange bg-orange px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-cream brutal-shadow-yellow hover-lift hover:bg-yellow hover:text-ink hover:border-yellow"
              >
                Book a Private Event
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

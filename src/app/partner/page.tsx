import type { Metadata } from "next";
import {
  Check,
  Coffee,
  Megaphone,
  Repeat,
  TrendingUp,
  Users,
  Utensils,
} from "lucide-react";
import { PartnershipForm } from "@/components/PartnershipForm";
import { buildWhatsAppUrl } from "@/lib/config";

export const metadata: Metadata = {
  title: "Partner With Us — Host Trivia at Your Lahore Cafe",
  description:
    "Fill your quiet weekday evenings with recurring live trivia nights. TukkaTrivia brings the questions, host, crowd, and promotion — you bring the coffee and space.",
};

const BENEFITS = [
  { icon: TrendingUp, title: "More footfall", body: "Turn slow weeknights into reliable, pre-registered full houses." },
  { icon: Utensils, title: "Higher F&B spend", body: "Teams stay 2–3 hours ordering coffee, snacks, and dinner together." },
  { icon: Repeat, title: "Recurring habits", body: "Biweekly or weekly trivia turns first-time visitors into regulars." },
  { icon: Megaphone, title: "Organic social buzz", body: "Every event creates reels, stories, tags, and word-of-mouth across Lahore." },
  { icon: Users, title: "Community identity", body: "Become known as the neighborhood spot with actual energy." },
  { icon: Coffee, title: "Zero extra workload", body: "No question writing, hosting, or ticketing headaches for your team." },
];

const FORMATS = [
  {
    tag: "Most popular",
    title: "Weekly General Trivia",
    body: "A reliable midweek anchor night with mixed rounds designed to draw returning teams every week.",
  },
  {
    tag: "High-ticket buzz",
    title: "Themed Special Nights",
    body: "Harry Potter, Coke Studio, Sitcoms, Cricket, or Desi Culture — built to sell out fast on Instagram.",
  },
  {
    tag: "Flagship",
    title: "Monthly Cafe Finals",
    body: "Top teams return for a bigger prize night, leaderboard trophies, and full-house content shoots.",
  },
];

const FAQS = [
  {
    q: "How does pricing or revenue sharing work?",
    a: "We keep partnerships flexible for independent Lahore cafes — depending on your seating capacity and weekday traffic, we tailor a simple model during our first WhatsApp call.",
  },
  {
    q: "Do we need our own sound system?",
    a: "If you have speakers and a mic, great! If not, TukkaTrivia can bring a portable setup for most indoor cafe spaces.",
  },
  {
    q: "Which evenings work best?",
    a: "Tuesday, Wednesday, and Thursday nights between 7:00 PM and 10:00 PM are the sweet spot for packing quiet hours.",
  },
  {
    q: "What minimum seating capacity do we need?",
    a: "Spaces with 30 to 80 seated guests create the liveliest trivia atmosphere.",
  },
];

export default function PartnerPage() {
  const waUrl = buildWhatsAppUrl(
    "Salam TukkaTrivia! I run a cafe in Lahore and want to chat about hosting trivia nights."
  );

  return (
    <div>
      {/* Hero */}
      <section className="border-b-2 border-ink bg-yellow text-ink">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex rounded-full border-2 border-ink bg-cream px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest">
                Cafe &amp; Venue Partnerships · Lahore
              </p>
              <h1 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight sm:text-6xl">
                Make Your Cafe the Place to Be.
              </h1>
              <p className="mt-5 max-w-xl text-lg font-medium leading-relaxed text-ink/85">
                We bring the questions, the energy, and the crowd. You bring the coffee, the food,
                and the space.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#inquiry-form"
                  className="inline-flex items-center rounded-full border-2 border-ink bg-ink px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-yellow brutal-shadow-sm hover-lift"
                >
                  Let&apos;s Work Together
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border-2 border-ink bg-cream px-6 py-3.5 text-sm font-bold text-ink hover:bg-orange hover:text-cream transition-colors"
                >
                  Quick WhatsApp Chat
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border-2 border-ink bg-cream brutal-shadow">
                <img
                  src="/images/cafe-partner.svg"
                  alt="Illustration of a full Lahore cafe on trivia night"
                  className="w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Why cafes partner with TukkaTrivia
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-2xl border-2 border-ink bg-cream p-6 brutal-shadow-sm"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-ink bg-yellow">
                <Icon className="h-5 w-5 text-ink" />
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-ink">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Who does what split */}
      <section className="border-y-2 border-ink bg-ink text-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            How a partnership works
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-3xl border-2 border-yellow bg-ink-soft p-7">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-yellow">
                What TukkaTrivia Provides
              </p>
              <ul className="mt-5 space-y-3 text-sm sm:text-base">
                {[
                  "Custom-written, crowd-tested trivia rounds & visuals",
                  "Experienced, witty live host to run the entire night",
                  "Event listing, registration flow & WhatsApp confirmations",
                  "Social media promotion across Instagram & TikTok",
                  "Answer sheets, pencils, scorekeeping & event flow",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-yellow" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border-2 border-cream/30 bg-cream p-7 text-ink">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-orange-deep">
                What Your Cafe Provides
              </p>
              <ul className="mt-5 space-y-3 text-sm sm:text-base">
                {[
                  "Comfortable seating & tables for teams of 2–6",
                  "Food, coffee, drinks & your usual warm hospitality",
                  "A quiet evening slot (usually Tue–Thu or Sun)",
                  "Basic lighting & space near a wall or center table",
                  "Cross-posting the event to your cafe's socials",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-orange-deep" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Example Event Formats
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FORMATS.map((f) => (
            <div
              key={f.title}
              className="flex flex-col justify-between rounded-2xl border-2 border-ink bg-cream-deep p-6"
            >
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-orange-deep">
                  {f.tag}
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Inquiry Form + FAQs */}
      <section
        id="inquiry-form"
        className="border-t-2 border-ink bg-cream-deep dot-grid-light"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-orange-deep">
                  Partnership FAQs
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-ink">
                  Got questions?
                </h2>
              </div>
              <div className="divide-y-2 divide-ink/15 rounded-2xl border-2 border-ink bg-cream">
                {FAQS.map((faq) => (
                  <details key={faq.q} className="group p-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-ink">
                      {faq.q}
                      <span className="font-mono text-lg text-orange-deep transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{faq.a}</p>
                  </details>
                ))}
              </div>
              {/* Testimonials intentionally hidden per PRD until real partner quotes exist */}
            </div>

            <div className="lg:col-span-7">
              <PartnershipForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

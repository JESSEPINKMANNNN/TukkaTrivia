import type { Metadata } from "next";
import { Building2, Check, GraduationCap, PartyPopper, Sparkles, Users } from "lucide-react";
import { PrivateEventForm } from "@/components/PrivateEventForm";

export const metadata: Metadata = {
  title: "Private Trivia Events in Lahore",
  description:
    "Book custom live trivia for corporate team-building, university societies, birthdays, and brand activations in Lahore.",
};

const AUDIENCES = [
  { icon: Building2, title: "Corporate Teams", desc: "Offsites, town halls, and Friday socials that employees actually enjoy." },
  { icon: GraduationCap, title: "University Societies", desc: "Campus nights, welcome weeks, and inter-department showdowns." },
  { icon: PartyPopper, title: "Birthdays & Parties", desc: "Custom rounds packed with inside jokes about the guest of honor." },
  { icon: Sparkles, title: "Brand Activations", desc: "Interactive crowd moments tailored to product launches or pop-ups." },
  { icon: Users, title: "Clubs & Friend Groups", desc: "Reunions, dholkis, or weekend rooftops that deserve more than playlists." },
];

const INCLUDED = [
  "Bespoke trivia deck tailored to your audience & theme",
  "Energetic live host running every round and tie-breaker",
  "Answer cards, pens, visuals, and live leaderboard scoring",
  "Audio/music clue rounds & optional inside-joke bonus questions",
  "Venue suggestions if you'd like to host at a partner cafe",
];

export default function PrivateEventsPage() {
  return (
    <div>
      <section className="border-b-2 border-ink bg-ink text-cream">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-yellow">
                Private Events · Lahore
              </p>
              <h1 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight sm:text-6xl">
                Skip the Boring Icebreakers.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
                We write custom trivia games and host them live at your office, campus, terrace, or
                favorite cafe — built for laughs, friendly rivalry, and big energy.
              </p>
              <a
                href="#private-form"
                className="mt-8 inline-flex items-center rounded-full border-2 border-yellow bg-yellow px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-ink brutal-shadow-orange hover-lift"
              >
                Book a Private Event
              </a>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border-2 border-yellow bg-ink-soft brutal-shadow-orange">
                <img
                  src="/images/private-event.svg"
                  alt="Illustration of a private trivia showdown"
                  className="w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="font-display text-3xl font-extrabold text-ink">Who we host for</h2>
              <ul className="mt-5 space-y-3">
                {AUDIENCES.map(({ icon: Icon, title, desc }) => (
                  <li
                    key={title}
                    className="flex items-start gap-3 rounded-2xl border-2 border-ink bg-cream-deep p-4"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-yellow">
                      <Icon className="h-5 w-5 text-ink" />
                    </span>
                    <div>
                      <p className="font-display text-lg font-extrabold text-ink">{title}</p>
                      <p className="text-xs leading-relaxed text-muted">{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-ink bg-ink p-6 text-cream">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-yellow">
                What&apos;s Included
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div id="private-form" className="lg:col-span-7">
            <PrivateEventForm />
          </div>
        </div>
      </section>
    </div>
  );
}

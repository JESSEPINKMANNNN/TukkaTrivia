import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for registering for TukkaTrivia events and using our website.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-orange-deep">
        Legal · Last updated December 2026
      </p>
      <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-ink">
        Terms of Use
      </h1>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink/85 sm:text-base">
        <section>
          <h2 className="font-display text-xl font-bold text-ink">Event registrations</h2>
          <p className="mt-2">
            Submitting a registration form records your request with status <strong>Pending</strong>
            . Your seats are only guaranteed once confirmed by TukkaTrivia on WhatsApp following
            manual payment completion (where applicable).
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-ink">Cancellations &amp; transfers</h2>
          <p className="mt-2">
            Unless an individual event page states otherwise, cancellations made on WhatsApp at
            least 24 hours before event start time qualify for a transfer or refund. You can always
            swap your spot with a friend by letting us know beforehand.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-ink">Fair play &amp; venue rules</h2>
          <p className="mt-2">
            Be kind to fellow teams, hosts, and partner cafe staff. No googling answers during
            rounds — the host&apos;s scoring call is final, and respectful good vibes are mandatory.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-ink">Demo content notice</h2>
          <p className="mt-2">
            During pre-launch preview, sample events, venue placeholders, and leaderboard rankings
            are clearly labeled <strong>Demo</strong> and do not represent confirmed partnerships or
            live ticket schedules.
          </p>
        </section>
      </div>
    </article>
  );
}

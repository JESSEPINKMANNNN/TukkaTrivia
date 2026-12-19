import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How TukkaTrivia collects, uses, and protects your contact information.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-orange-deep">
        Legal · Last updated December 2026
      </p>
      <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-ink">
        Privacy Policy
      </h1>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink/85 sm:text-base">
        <section>
          <h2 className="font-display text-xl font-bold text-ink">What we collect</h2>
          <p className="mt-2">
            When you register for a trivia night or submit a cafe partnership or private event
            inquiry, we collect only what we need to respond and run the event: your name, email
            address, WhatsApp number, team details, and optional message.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-ink">How we use your data</h2>
          <p className="mt-2">
            We use your information to confirm event seats via WhatsApp, share manual payment
            instructions, coordinate partner or private event inquiries, and manage attendance on
            event day. We never sell your personal information to third parties.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-ink">Retention &amp; deletion</h2>
          <p className="mt-2">
            Event registration records are retained for operational and bookkeeping purposes for up
            to 12 months after an event, then archived or removed. You can request deletion of your
            data anytime by messaging us on WhatsApp or emailing our team.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-ink">Payments</h2>
          <p className="mt-2">
            At launch, TukkaTrivia does not collect card or banking credentials through this
            website. All payments are arranged manually after WhatsApp confirmation.
          </p>
        </section>
      </div>
    </article>
  );
}

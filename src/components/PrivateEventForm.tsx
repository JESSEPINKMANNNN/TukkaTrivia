"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/config";

const EVENT_TYPES = [
  "Corporate Team-Building",
  "University Society / Campus Night",
  "Birthday / Private Party",
  "Brand Activation / Launch",
  "Community / Club Event",
  "Other",
];

export function PrivateEventForm() {
  const [form, setForm] = useState({
    name: "",
    organization: "",
    email: "",
    whatsapp: "",
    eventType: EVENT_TYPES[0],
    headcount: "",
    preferredDate: "",
    location: "",
    message: "",
    website: "", // honeypot
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  function update(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});

    try {
      const res = await fetch("/api/inquiries/private", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        setError(json.error || "Please check your details and try again.");
        return;
      }
      setSubmittedId(json.inquiry.id);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedId) {
    const waUrl = buildWhatsAppUrl(
      `Salam TukkaTrivia! I just requested a private event quote (${form.eventType}, ~${form.headcount} guests). Ref: ${submittedId}`
    );
    return (
      <div className="rounded-3xl border-2 border-ink bg-cream p-8 brutal-shadow">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-yellow">
          <CheckCircle2 className="h-7 w-7 text-ink" />
        </div>
        <h3 className="mt-5 font-display text-3xl font-extrabold text-ink">
          Quote request received!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Reference <span className="font-mono font-bold text-ink">{submittedId}</span> is saved.
          We&apos;ll send back a tailored rundown and quote on WhatsApp or email within 24–48 hours.
        </p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-[#25D366] px-6 py-3 text-sm font-extrabold text-ink brutal-shadow-sm hover-lift"
        >
          <MessageCircle className="h-4 w-4" />
          Chat about your event on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border-2 border-ink bg-cream p-6 sm:p-8 brutal-shadow"
    >
      <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
        Request a Private Event Quote
      </h3>
      <p className="mt-1 text-sm text-muted">
        Tell us your crowd size and vibe — we&apos;ll handle the rest.
      </p>

      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-bold text-ink">Your name *</span>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Full name"
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm"
          />
          {fieldErrors.name && (
            <span className="mt-1 block text-xs font-semibold text-orange-deep">
              {fieldErrors.name}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs font-bold text-ink">Organization / university / group</span>
          <input
            type="text"
            value={form.organization}
            onChange={(e) => update("organization", e.target.value)}
            placeholder="Optional"
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm"
          />
        </label>

        <label className="block">
          <span className="text-xs font-bold text-ink">Email *</span>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@company.com"
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm"
          />
          {fieldErrors.email && (
            <span className="mt-1 block text-xs font-semibold text-orange-deep">
              {fieldErrors.email}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs font-bold text-ink">WhatsApp number *</span>
          <input
            type="tel"
            required
            value={form.whatsapp}
            onChange={(e) => update("whatsapp", e.target.value)}
            placeholder="+92 300 1234567"
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm"
          />
          {fieldErrors.whatsapp && (
            <span className="mt-1 block text-xs font-semibold text-orange-deep">
              {fieldErrors.whatsapp}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs font-bold text-ink">Event type *</span>
          <select
            value={form.eventType}
            onChange={(e) => update("eventType", e.target.value)}
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm font-semibold"
          >
            {EVENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-bold text-ink">Expected headcount *</span>
          <input
            type="text"
            required
            value={form.headcount}
            onChange={(e) => update("headcount", e.target.value)}
            placeholder="e.g. 30–50 people"
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm"
          />
          {fieldErrors.headcount && (
            <span className="mt-1 block text-xs font-semibold text-orange-deep">
              {fieldErrors.headcount}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs font-bold text-ink">Preferred date</span>
          <input
            type="date"
            value={form.preferredDate}
            onChange={(e) => update("preferredDate", e.target.value)}
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm"
          />
        </label>

        <label className="block">
          <span className="text-xs font-bold text-ink">Location / venue</span>
          <input
            type="text"
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
            placeholder="Office, campus, home, or need a cafe?"
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm"
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="text-xs font-bold text-ink">Tell us about the vibe &amp; themes</span>
          <textarea
            rows={4}
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder="Inside jokes, company themes, fandom preferences, or anything else."
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm"
          />
        </label>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-xl border-2 border-orange-deep bg-orange/15 px-3.5 py-2.5 text-xs font-bold text-ink"
        >
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-orange px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-cream brutal-shadow-sm hover-lift hover:bg-ink hover:text-yellow disabled:opacity-60"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitting ? "Sending request..." : "Get a Custom Quote"}
      </button>

      <p className="mt-3 text-center text-[11px] text-muted">
        See our{" "}
        <Link href="/privacy" className="underline hover:text-ink">
          Privacy Policy
        </Link>{" "}
        for how we handle inquiry details.
      </p>
    </form>
  );
}

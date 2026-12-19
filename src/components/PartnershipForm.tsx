"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/config";

export function PartnershipForm() {
  const [form, setForm] = useState({
    cafeName: "",
    contactPerson: "",
    email: "",
    whatsapp: "",
    location: "",
    instagram: "",
    capacity: "",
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
      const res = await fetch("/api/inquiries/partnership", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        setError(json.error || "Please review your details and try again.");
        return;
      }
      setSubmittedId(json.inquiry.id);
    } catch {
      setError("Network error. Please try again or reach out on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedId) {
    const waUrl = buildWhatsAppUrl(
      `Salam TukkaTrivia! I just submitted a cafe partnership inquiry for "${form.cafeName}" (${form.location}). Ref: ${submittedId}`
    );
    return (
      <div className="rounded-3xl border-2 border-ink bg-cream p-8 brutal-shadow">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-yellow">
          <CheckCircle2 className="h-7 w-7 text-ink" />
        </div>
        <h3 className="mt-5 font-display text-3xl font-extrabold text-ink">
          We&apos;ve got your cafe inquiry!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Reference <span className="font-mono font-bold text-ink">{submittedId}</span> is saved.
          Our partnerships team will reach out on WhatsApp or email within 1–2 business days to
          chat dates, crowd capacity, and formats.
        </p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-[#25D366] px-6 py-3 text-sm font-extrabold text-ink brutal-shadow-sm hover-lift"
        >
          <MessageCircle className="h-4 w-4" />
          Ping us on WhatsApp now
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
        Let&apos;s Work Together
      </h3>
      <p className="mt-1 text-sm text-muted">
        Tell us a bit about your space — no commitment, just a quick chat.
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
          <span className="text-xs font-bold text-ink">Cafe / venue name *</span>
          <input
            type="text"
            required
            value={form.cafeName}
            onChange={(e) => update("cafeName", e.target.value)}
            placeholder="e.g. Corner Espresso Bar"
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm"
          />
          {fieldErrors.cafeName && (
            <span className="mt-1 block text-xs font-semibold text-orange-deep">
              {fieldErrors.cafeName}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs font-bold text-ink">Contact person *</span>
          <input
            type="text"
            required
            value={form.contactPerson}
            onChange={(e) => update("contactPerson", e.target.value)}
            placeholder="Your full name"
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm"
          />
          {fieldErrors.contactPerson && (
            <span className="mt-1 block text-xs font-semibold text-orange-deep">
              {fieldErrors.contactPerson}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs font-bold text-ink">Email *</span>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="owner@yourcafe.pk"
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

        <label className="block sm:col-span-2">
          <span className="text-xs font-bold text-ink">Cafe location / area in Lahore *</span>
          <input
            type="text"
            required
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
            placeholder="e.g. MM Alam Road, Gulberg III"
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm"
          />
          {fieldErrors.location && (
            <span className="mt-1 block text-xs font-semibold text-orange-deep">
              {fieldErrors.location}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs font-bold text-ink">Instagram profile</span>
          <input
            type="text"
            value={form.instagram}
            onChange={(e) => update("instagram", e.target.value)}
            placeholder="@yourcafe"
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm"
          />
        </label>

        <label className="block">
          <span className="text-xs font-bold text-ink">Seating capacity</span>
          <input
            type="text"
            value={form.capacity}
            onChange={(e) => update("capacity", e.target.value)}
            placeholder="e.g. 40–60 guests"
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm"
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="text-xs font-bold text-ink">Additional information</span>
          <textarea
            rows={4}
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder="Which evenings are quietest? Do you have speakers or a mic?"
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
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-ink px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-yellow brutal-shadow-sm hover-lift hover:bg-orange hover:text-cream disabled:opacity-60"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitting ? "Sending inquiry..." : "Let's Work Together"}
      </button>

      <p className="mt-3 text-center text-[11px] text-muted">
        Protected under our{" "}
        <Link href="/privacy" className="underline hover:text-ink">
          Privacy Policy
        </Link>
        . We never share venue contact details.
      </p>
    </form>
  );
}

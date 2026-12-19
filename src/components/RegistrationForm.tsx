"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, Users } from "lucide-react";
import type { EnrichedEvent } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/config";
import { formatEventDate, formatPkr } from "@/lib/format";

interface RegistrationFormProps {
  event: EnrichedEvent;
}

export function RegistrationForm({ event }: RegistrationFormProps) {
  const [registrationType, setRegistrationType] = useState<"individual" | "team">("team");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [teamName, setTeamName] = useState("");
  const [participantCount, setParticipantCount] = useState(
    Math.min(Math.max(event.teamSizeMin, 2), Math.max(1, event.spotsRemaining))
  );
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<{
    id: string;
    participantCount: number;
    teamName: string;
    fullName: string;
  } | null>(null);

  const isClosed = event.status === "cancelled" || event.spotsRemaining <= 0;
  const maxAllowed =
    registrationType === "individual"
      ? 1
      : Math.min(event.teamSizeMax, event.spotsRemaining || event.teamSizeMax);

  function switchType(next: "individual" | "team") {
    setRegistrationType(next);
    if (next === "individual") {
      setParticipantCount(1);
    } else {
      setParticipantCount(
        Math.min(Math.max(event.teamSizeMin, 2), Math.max(1, event.spotsRemaining))
      );
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});

    try {
      const res = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId: event.id,
          fullName,
          email,
          whatsapp,
          registrationType,
          teamName: registrationType === "team" ? teamName : "",
          participantCount: registrationType === "individual" ? 1 : participantCount,
          website,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        setError(json.error || "Something went wrong. Please check your details and try again.");
        return;
      }
      setConfirmation({
        id: json.registration.id,
        participantCount: json.registration.participantCount,
        teamName: json.registration.teamName,
        fullName: json.registration.fullName,
      });
    } catch {
      setError("Network error while saving your registration. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    const waText = `Salam TukkaTrivia! I just registered for "${event.title}" (${formatEventDate(
      event.startTime
    )}). Name: ${confirmation.fullName}, ${
      confirmation.teamName ? `Team: ${confirmation.teamName}, ` : ""
    }Players: ${confirmation.participantCount}. Ref: ${confirmation.id}`;
    const waUrl = buildWhatsAppUrl(waText);

    return (
      <div className="rounded-2xl border-2 border-ink bg-cream p-6 brutal-shadow">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-yellow">
          <CheckCircle2 className="h-6 w-6 text-ink" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-extrabold text-ink">
          You&apos;re on the list! (Pending)
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Reference <span className="font-mono font-bold text-ink">{confirmation.id}</span> has been
          saved with status <strong>Pending</strong>. Our team will message you on WhatsApp shortly
          to confirm your {confirmation.participantCount}{" "}
          {confirmation.participantCount === 1 ? "spot" : "spots"} and share manual payment details
          (bank transfer, JazzCash, or Easypaisa).
        </p>

        <div className="mt-5 rounded-xl border-2 border-ink bg-cream-deep p-4 text-xs">
          <p className="font-mono font-bold uppercase tracking-wider text-orange-deep">
            Estimated total (paid manually after WhatsApp confirmation)
          </p>
          <p className="mt-1 font-display text-2xl font-extrabold text-ink">
            {formatPkr(event.pricePkr * confirmation.participantCount)}
          </p>
          <p className="mt-1 text-muted">
            No online payment was taken on this page.
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-[#25D366] px-5 py-3 text-sm font-extrabold text-ink brutal-shadow-sm hover-lift"
          >
            <MessageCircle className="h-4 w-4" />
            Confirm faster on WhatsApp
          </a>
          <Link
            href="/events"
            className="inline-flex items-center justify-center rounded-full border-2 border-ink bg-cream px-5 py-2.5 text-xs font-bold text-ink hover:bg-yellow transition-colors"
          >
            Browse more trivia nights
          </Link>
        </div>
      </div>
    );
  }

  if (isClosed) {
    const waUrl = buildWhatsAppUrl(
      `Salam TukkaTrivia! Could I join the waitlist for "${event.title}" (${formatEventDate(
        event.startTime
      )})?`
    );
    return (
      <div className="rounded-2xl border-2 border-ink bg-ink p-6 text-cream brutal-shadow-yellow">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-yellow">
          {event.status === "cancelled" ? "Event Cancelled" : "Currently Sold Out"}
        </p>
        <h3 className="mt-2 font-display text-2xl font-extrabold">
          {event.status === "cancelled"
            ? "This night has been cancelled"
            : "Every table is full right now"}
        </h3>
        <p className="mt-2 text-sm text-cream/80">
          {event.status === "cancelled"
            ? "Check out our other upcoming trivia nights across Lahore."
            : "Message us on WhatsApp and we will ping you first if a team drops out."}
        </p>
        <div className="mt-5 flex flex-col gap-2.5">
          {event.status !== "cancelled" && (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-yellow px-5 py-3 text-sm font-extrabold text-ink"
            >
              <MessageCircle className="h-4 w-4" />
              Join WhatsApp Waitlist
            </a>
          )}
          <Link
            href="/events"
            className="inline-flex items-center justify-center rounded-full border border-cream/40 px-5 py-2.5 text-xs font-bold text-cream"
          >
            View other nights
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border-2 border-ink bg-cream p-6 brutal-shadow"
    >
      <div className="flex items-center justify-between gap-3 border-b-2 border-ink pb-4">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-orange-deep">
            Quick Registration
          </p>
          <h3 className="font-display text-2xl font-extrabold text-ink">Reserve Your Spot</h3>
        </div>
        <div className="text-right">
          <p className="font-display text-xl font-extrabold text-ink leading-none">
            {formatPkr(event.pricePkr)}
          </p>
          <p className="mt-0.5 font-mono text-[10px] uppercase text-muted">{event.priceLabel}</p>
        </div>
      </div>

      {/* Registration type toggle */}
      <div className="mt-5">
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
          Registering as
        </span>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => switchType("team")}
            className={`rounded-xl border-2 border-ink py-2.5 text-sm font-bold transition-colors ${
              registrationType === "team"
                ? "bg-yellow text-ink"
                : "bg-cream-deep text-ink/70 hover:bg-cream"
            }`}
          >
            <Users className="mr-1.5 inline h-4 w-4" />
            Team
          </button>
          <button
            type="button"
            onClick={() => switchType("individual")}
            className={`rounded-xl border-2 border-ink py-2.5 text-sm font-bold transition-colors ${
              registrationType === "individual"
                ? "bg-yellow text-ink"
                : "bg-cream-deep text-ink/70 hover:bg-cream"
            }`}
          >
            Individual
          </button>
        </div>
      </div>

      <div className="mt-4 space-y-4">
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label>
            Website
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </label>
        </div>

        <label className="block">
          <span className="text-xs font-bold text-ink">Full name *</span>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Ayesha Khan"
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm text-ink"
          />
          {fieldErrors.fullName && (
            <span className="mt-1 block text-xs font-semibold text-orange-deep">
              {fieldErrors.fullName}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs font-bold text-ink">Email address *</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm text-ink"
          />
          {fieldErrors.email && (
            <span className="mt-1 block text-xs font-semibold text-orange-deep">
              {fieldErrors.email}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs font-bold text-ink">WhatsApp number (Pakistan) *</span>
          <input
            type="tel"
            required
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="+92 300 1234567"
            className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm text-ink"
          />
          {fieldErrors.whatsapp && (
            <span className="mt-1 block text-xs font-semibold text-orange-deep">
              {fieldErrors.whatsapp}
            </span>
          )}
        </label>

        {registrationType === "team" && (
          <>
            <label className="block">
              <span className="text-xs font-bold text-ink">Team name *</span>
              <input
                type="text"
                required
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="e.g. Zero Clue Crew"
                className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm text-ink"
              />
              {fieldErrors.teamName && (
                <span className="mt-1 block text-xs font-semibold text-orange-deep">
                  {fieldErrors.teamName}
                </span>
              )}
            </label>

            <label className="block">
              <span className="text-xs font-bold text-ink">
                Number of players ({event.teamSizeMin}–{maxAllowed}) *
              </span>
              <input
                type="number"
                required
                min={event.teamSizeMin}
                max={maxAllowed}
                value={participantCount}
                onChange={(e) => setParticipantCount(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm font-bold text-ink"
              />
            </label>
          </>
        )}
      </div>

      <div className="mt-5 rounded-xl border border-line bg-cream-deep p-3.5 text-xs text-muted">
        <p className="font-semibold text-ink">Manual payment confirmation</p>
        <p className="mt-1 leading-relaxed">
          No card needed here. After registering, our team confirms on WhatsApp and shares bank
          transfer / JazzCash / Easypaisa instructions.
        </p>
        {event.pricePkr > 0 && (
          <p className="mt-2 font-mono font-bold text-ink">
            Est. total: {formatPkr(event.pricePkr * participantCount)}
          </p>
        )}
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
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-yellow px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-ink brutal-shadow-sm hover-lift hover:bg-orange hover:text-cream disabled:opacity-60"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitting ? "Saving spot..." : "Submit Registration"}
      </button>

      <p className="mt-3 text-center text-[11px] text-muted">
        By registering you agree to our{" "}
        <Link href="/privacy" className="underline hover:text-ink">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link href="/terms" className="underline hover:text-ink">
          Terms
        </Link>
        .
      </p>
    </form>
  );
}

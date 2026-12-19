import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <span className="inline-flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-ink bg-yellow font-display text-5xl font-extrabold brutal-shadow">
        ?
      </span>
      <h1 className="mt-6 font-display text-4xl font-extrabold text-ink sm:text-5xl">
        Wild guess, wrong page.
      </h1>
      <p className="mt-3 text-base text-muted">
        We couldn&apos;t find that page — maybe it moved or the event wrapped up.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full border-2 border-ink bg-ink px-6 py-3 text-sm font-bold text-yellow brutal-shadow-sm hover-lift"
        >
          Go Home
        </Link>
        <Link
          href="/events"
          className="rounded-full border-2 border-ink bg-cream px-6 py-3 text-sm font-bold text-ink hover:bg-yellow transition-colors"
        >
          Browse Events
        </Link>
      </div>
    </div>
  );
}

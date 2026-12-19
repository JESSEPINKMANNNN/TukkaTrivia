import Link from "next/link";

interface BrandLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

export function BrandLogo({ inverted = false, compact = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 focus-visible:outline-orange"
      aria-label="TukkaTrivia home"
    >
      <span
        className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink font-display text-xl font-extrabold transition-transform group-hover:-rotate-6 ${
          inverted ? "bg-yellow text-ink" : "bg-yellow text-ink"
        }`}
      >
        ?
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-orange border border-ink" />
      </span>
      {!compact && (
        <span
          className={`font-display text-xl font-extrabold tracking-tight leading-none ${
            inverted ? "text-cream" : "text-ink"
          }`}
        >
          Tukka<span className="text-orange">Trivia</span>
        </span>
      )}
    </Link>
  );
}

interface DemoBadgeProps {
  label?: string;
  compact?: boolean;
}

export function DemoBadge({ label = "Demo", compact = false }: DemoBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-ink bg-yellow font-mono font-bold uppercase tracking-wider text-ink ${
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-0.5 text-[11px]"
      }`}
      title="Placeholder sample content to be replaced before public launch"
    >
      {label}
    </span>
  );
}

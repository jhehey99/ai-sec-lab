import type { ModuleStatus } from "@/data/curriculum";

const STATUS_CONFIG: Record<
  ModuleStatus,
  { label: string; dot: string; text: string }
> = {
  done: {
    label: "done",
    dot: "bg-emerald-400",
    text: "text-emerald-400",
  },
  in_progress: {
    label: "active",
    dot: "bg-amber-400",
    text: "text-amber-400",
  },
  todo: {
    label: "todo",
    dot: "bg-zinc-600",
    text: "text-zinc-400",
  },
};

export function StatusBadge({ status }: { status: ModuleStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-xs whitespace-nowrap ${cfg.text}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`}
        aria-hidden="true"
      />
      <span>{cfg.label}</span>
    </span>
  );
}

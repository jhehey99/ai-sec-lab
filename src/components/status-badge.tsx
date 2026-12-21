import type { ModuleStatus } from "@/data/curriculum";

const STATUS_CONFIG: Record<
  ModuleStatus,
  { label: string; className: string }
> = {
  done: {
    label: "DONE",
    className:
      "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
  },
  in_progress: {
    label: "IN PROGRESS",
    className: "bg-amber-500/10 text-amber-400 border-amber-500/25",
  },
  todo: {
    label: "TODO",
    className: "bg-zinc-800/80 text-zinc-400 border-zinc-700/80",
  },
};

export function StatusBadge({ status }: { status: ModuleStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center rounded px-2 py-0.5 font-mono text-[11px] font-medium tracking-wide border whitespace-nowrap ${cfg.className}`}
    >
      {cfg.label}
    </span>
  );
}

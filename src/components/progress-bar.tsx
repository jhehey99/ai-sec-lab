interface ProgressBarProps {
  value: number;
  label?: string;
  tone?: "sky" | "emerald" | "amber";
}

const TONE_MAP = {
  sky: "bg-sky-400",
  emerald: "bg-emerald-400",
  amber: "bg-amber-400",
};

export function ProgressBar({
  value,
  label,
  tone = "sky",
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? "Progress"}
      className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden"
    >
      <div
        className={`h-full rounded-full transition-all ${TONE_MAP[tone]}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

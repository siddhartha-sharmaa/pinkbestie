export function ProgressBar({ current, total, label }: { current: number; total: number; label: string }) {
  const percent = Math.round((current / total) * 100)
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2 text-sm font-bold text-muted-foreground">
        <span>{label}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-pink-100/90 px-2.5 py-0.5 text-xs font-extrabold text-primary">
          {percent}% <span aria-hidden="true">🧸</span>
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={current}
        aria-label={label}
        className="h-3.5 overflow-hidden rounded-full bg-pink-100/90 p-0.5 shadow-inner"
      >
        <div
          className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-pink-400 via-rose-500 to-fuchsia-500 transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        >
          <span
            aria-hidden="true"
            className="animate-shimmer absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent"
          />
        </div>
      </div>
    </div>
  )
}

export default function Loading() {
  return (
    <div className="grid min-h-[70svh] place-items-center bg-void px-5" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-2.5">
          {["CODE", "|", "WITH", "- D"].map((part) => (
            <span
              key={part}
              className={`font-display text-2xl font-bold sm:text-3xl ${
                part === "- D" ? "text-flame" : part === "|" ? "text-steel" : "text-warm"
              }`}
            >
              {part}
            </span>
          ))}
        </div>
        <div className="h-px w-48 overflow-hidden bg-white/12 sm:w-64">
          <div className="h-full w-full origin-left animate-pulse bg-gradient-to-r from-transparent via-flame to-transparent" />
        </div>
        <p className="font-mono text-[9px] tracking-[0.36em] text-steel uppercase">Loading experience</p>
      </div>
    </div>
  );
}

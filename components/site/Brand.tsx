/** Wordmark: a gold hexagon (from the gym's hex light ceiling) and the name. */
export function Brand({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-display text-[17px] font-extrabold tracking-[-0.01em] ${className}`}>
      <svg viewBox="0 0 24 24" className="size-[22px] text-gold" aria-hidden="true">
        <path fill="currentColor" d="M6 2.5h12l6 9.5-6 9.5H6L0 12z" />
      </svg>
      IRON FOREST
    </span>
  );
}

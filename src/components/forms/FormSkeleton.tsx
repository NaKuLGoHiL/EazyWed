export function FormSkeleton() {
  return (
    <div
      aria-hidden
      className="space-y-5 rounded-[var(--radius-frame)] border border-hairline bg-surface/70 p-6 shadow-[var(--shadow-soft)] sm:p-10"
    >
      <div className="h-8 w-1/2 animate-pulse rounded-full bg-mist" />
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="h-[58px] animate-pulse rounded-[var(--radius-control)] bg-mist/60" />
      ))}
      <div className="ml-auto h-14 w-44 animate-pulse rounded-full bg-mist" />
    </div>
  );
}

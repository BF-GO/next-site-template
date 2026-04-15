export default function LocaleLoading() {
  return (
    <section
      className="flex min-h-[60vh] flex-col justify-center gap-6"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="bg-border/60 h-5 w-32 animate-pulse rounded-full" />
      <div className="space-y-4">
        <div className="bg-border/60 h-12 w-full max-w-2xl animate-pulse rounded-2xl" />
        <div className="bg-border/40 h-5 w-full max-w-3xl animate-pulse rounded-full" />
        <div className="bg-border/40 h-5 w-full max-w-2xl animate-pulse rounded-full" />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="border-border/70 bg-card/70 h-40 animate-pulse rounded-3xl border"
          />
        ))}
      </div>
    </section>
  );
}

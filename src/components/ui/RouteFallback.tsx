export function RouteFallback() {
  return (
    <div className="container-page py-16 sm:py-20" aria-busy="true" aria-label="Loading page">
      <div className="h-3 w-24 animate-pulse rounded bg-line" />
      <div className="mt-4 h-10 w-3/4 max-w-lg animate-pulse rounded bg-line" />
      <div className="mt-3 h-4 w-1/2 max-w-md animate-pulse rounded bg-line-soft" />
      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index}>
            <div className="aspect-square animate-pulse rounded-[4px] bg-paper-2" />
            <div className="mt-3 h-4 w-2/3 animate-pulse rounded bg-line-soft" />
            <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-line-soft" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}

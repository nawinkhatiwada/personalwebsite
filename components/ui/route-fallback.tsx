/** Minimal placeholder while a dynamic route's content streams in. */
export function RouteFallback() {
  return (
    <div className="container-page min-h-[70dvh] pt-20" aria-busy="true">
      <div className="h-3 w-24 animate-pulse rounded-full bg-bg-sunken" />
      <div className="mt-8 h-16 max-w-xl animate-pulse rounded-xl bg-bg-sunken" />
    </div>
  );
}

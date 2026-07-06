function SkeletonCard() {
  return (
    <div className="rounded-2xl bg-white shadow-soft overflow-hidden animate-pulse">
      <div className="h-52 w-full bg-gradient-to-br from-brand-100 to-brand-50" />
      <div className="p-5 space-y-3">
        <div className="h-4 w-3/4 rounded-full bg-brand-100" />
        <div className="h-3 w-1/2 rounded-full bg-brand-50" />
        <div className="flex items-center justify-between pt-2">
          <div className="h-5 w-20 rounded-full bg-brand-100" />
          <div className="h-8 w-24 rounded-full bg-brand-50" />
        </div>
      </div>
    </div>
  );
}

/**
 * Grid of skeleton hotel cards shown while data is loading.
 * Deliberately NOT a spinner — gives the user a preview of the layout to come.
 */
export default function Loader({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

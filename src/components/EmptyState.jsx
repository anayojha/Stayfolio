/**
 * Shown when a search/filter combination returns zero hotels,
 * or when the favorites list is empty.
 */
export default function EmptyState({
  title = 'No hotels found',
  message = 'Try adjusting your search or filters to see more results.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-6 animate-fade-in">
      <svg
        width="140"
        height="140"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mb-6"
      >
        <circle cx="100" cy="100" r="90" fill="#eef4ff" />
        <rect x="55" y="85" width="90" height="60" rx="8" fill="#dbe6fe" />
        <rect x="70" y="70" width="60" height="25" rx="6" fill="#93b6fd" />
        <circle cx="85" cy="115" r="6" fill="#3766f2" />
        <circle cx="115" cy="115" r="6" fill="#3766f2" />
        <path d="M85 132c5 6 25 6 30 0" stroke="#3766f2" strokeWidth="4" strokeLinecap="round" />
        <path d="M40 150 L160 150" stroke="#bfd4fe" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <h3 className="font-display text-xl font-semibold text-brand-950">{title}</h3>
      <p className="mt-2 max-w-sm text-slate-500">{message}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-6 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-700 active:scale-95"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

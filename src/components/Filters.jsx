function FieldLabel({ children }) {
  return <label className="mb-1.5 block text-xs font-semibold text-slate-500">{children}</label>;
}

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100 transition';

/**
 * Filter sidebar (or drawer, on mobile). Fully controlled — parent (Home page)
 * owns the filters state via useHotels(), this component just renders inputs
 * and calls onChange with the updated filters object.
 */
export default function Filters({ filters, onChange, onReset, sortBy, onSortChange }) {
  const update = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <aside className="rounded-2xl bg-white p-5 shadow-soft lg:sticky lg:top-24">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-display text-base font-semibold text-brand-950">Filters</h2>
        <button
          onClick={onReset}
          className="text-xs font-semibold text-brand-600 hover:text-brand-700 hover:underline"
        >
          Reset all
        </button>
      </div>

      <div className="space-y-5">
        <div>
          <FieldLabel>Location</FieldLabel>
          <input
            type="text"
            value={filters.location}
            onChange={(e) => update('location', e.target.value)}
            placeholder="e.g. Goa, Jaipur..."
            className={inputClass}
          />
        </div>

        <div>
          <FieldLabel>Price range (₹)</FieldLabel>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="0"
              value={filters.minPrice}
              onChange={(e) => update('minPrice', e.target.value)}
              placeholder="Min"
              className={inputClass}
            />
            <span className="text-slate-300">–</span>
            <input
              type="number"
              min="0"
              value={filters.maxPrice}
              onChange={(e) => update('maxPrice', e.target.value)}
              placeholder="Max"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <FieldLabel>Rating range</FieldLabel>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="0"
              max="5"
              step="0.1"
              value={filters.minRating}
              onChange={(e) => update('minRating', e.target.value)}
              placeholder="Min"
              className={inputClass}
            />
            <span className="text-slate-300">–</span>
            <input
              type="number"
              min="0"
              max="5"
              step="0.1"
              value={filters.maxRating}
              onChange={(e) => update('maxRating', e.target.value)}
              placeholder="Max"
              className={inputClass}
            />
          </div>
        </div>

        <div className="border-t border-slate-100 pt-5">
          <FieldLabel>Sort by</FieldLabel>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className={inputClass}
          >
            <option value="default">Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Rating: High to Low</option>
            <option value="alphabetical">Alphabetical (A–Z)</option>
          </select>
        </div>
      </div>
    </aside>
  );
}

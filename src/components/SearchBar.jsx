import { useState, useEffect } from 'react';

/**
 * Controlled search input with built-in debounce. Calls onSearch(term)
 * only after the user has paused typing for `delay` ms, so we never
 * re-filter the hotel list on every single keystroke.
 */
export default function SearchBar({ onSearch, delay = 350, initialValue = '', large = false }) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value);
    }, delay);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, delay]);

  return (
    <div
      className={`flex items-center gap-3 rounded-2xl bg-white shadow-card ${
        large ? 'px-5 py-4' : 'px-4 py-2.5'
      }`}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="#3766f2"
        strokeWidth="2"
        className="shrink-0"
      >
        <circle cx="9" cy="9" r="6" />
        <path d="M14 14l4 4" strokeLinecap="round" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search by hotel name or destination..."
        className={`w-full bg-transparent text-slate-800 placeholder:text-slate-400 focus:outline-none ${
          large ? 'text-base' : 'text-sm'
        }`}
      />
      {value && (
        <button
          onClick={() => setValue('')}
          aria-label="Clear search"
          className="shrink-0 text-slate-400 hover:text-slate-600"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 8.6L14.1 4.5l1.4 1.4L11.4 10l4.1 4.1-1.4 1.4L10 11.4l-4.1 4.1-1.4-1.4L8.6 10 4.5 5.9l1.4-1.4z" />
          </svg>
        </button>
      )}
    </div>
  );
}

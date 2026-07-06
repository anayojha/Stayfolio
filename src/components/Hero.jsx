import SearchBar from './SearchBar';

export default function Hero({ onSearch, resultCount, loading }) {
  return (
    <section className="relative overflow-hidden">
      <div className="relative h-[380px] w-full sm:h-[420px]">
        <img
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=80"
          alt="Luxury hotel pool at golden hour"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <span className="mb-3 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
            500+ stays across India
          </span>
          <h1 className="font-display max-w-2xl text-3xl font-bold text-white sm:text-5xl">
            Find your next <span className="text-brand-200">perfect stay</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm text-white/85 sm:text-base">
            Search hotels by name or destination, filter by price and rating,
            and book with confidence.
          </p>
        </div>
      </div>

      {/* Floating search card, overlapping the hero image bottom edge */}
      <div className="relative z-10 mx-auto -mt-10 max-w-3xl px-4 sm:-mt-12">
        <SearchBar onSearch={onSearch} large />
        <p className="mt-3 text-center text-sm text-slate-500">
          {loading ? 'Searching hotels…' : `${resultCount} stays available`}
        </p>
      </div>
    </section>
  );
}

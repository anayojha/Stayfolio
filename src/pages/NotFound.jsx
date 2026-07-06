import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <span className="font-display text-7xl font-extrabold text-brand-200">404</span>
      <h1 className="mt-2 font-display text-2xl font-bold text-brand-950">Page not found</h1>
      <p className="mt-2 max-w-sm text-slate-500">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-700 active:scale-95"
      >
        Back to home
      </Link>
    </div>
  );
}

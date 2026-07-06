# Stayfolio 🏨

A modern hotel search & booking-discovery app built with **React 19, Vite, Tailwind CSS, React Router DOM, Axios, Context API, and LocalStorage.**

Live data comes from the public demo API:
`https://demohotelsapi.pythonanywhere.com/hotels/`

## Why client-side filtering?

The demo API documents query parameters (`location`, `price`, `min_price`, `max_price`,
`rating`, `min_rating`, `max_rating`, `search`, `limit`, `skip`, `order_by`) but the
hosted instance doesn't reliably apply them. To guarantee correct behavior, the app:

1. Fetches the **entire** hotel list once from `GET /hotels/` on load.
2. Performs search, location/price/rating filtering, sorting, and pagination
   **entirely in React state** (see `src/hooks/useHotels.js`).
3. Only calls `GET /hotels/:id/` for the Hotel Details page.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Folder structure

```
src/
  components/   Reusable presentational components (Navbar, Hero, HotelCard, etc.)
  pages/        Route-level pages (Home, HotelDetails, Favorites, NotFound)
  services/     Axios instance + API calls (single source of truth for the base URL)
  context/      FavoritesContext (Context API + localStorage persistence)
  hooks/        useHotels — search/filter/sort/pagination logic
  App.jsx       Router + layout
  main.jsx      React 19 entry point
```

## Features

- Hero section with live, debounced search
- Filter sidebar: location, min/max price, min/max rating, reset
- Sort: price asc/desc, rating desc, alphabetical
- Client-side pagination (9 hotels per page)
- Hotel details page with photo gallery, description, price, rating
- Favorites: add/remove, persisted to `localStorage` via Context API
- Skeleton-card loading states (no spinners)
- Friendly empty state and retryable error state
- Fully responsive (mobile / tablet / desktop)
- Sticky glassmorphism navbar with a live favorites-count badge

## Tech stack

React 19 · Vite · Tailwind CSS · React Router DOM · Axios · Context API · LocalStorage

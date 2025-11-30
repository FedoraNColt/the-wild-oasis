# The Wild Oasis

React + Vite admin dashboard for managing a boutique cabin business. It sits on top of Supabase and covers everything from bookings to check-ins, cabin inventory, staff accounts, settings, and performance analytics.

## Features
- Authenticated workspace with protected routes, login/logout, password and profile updates, and per-user avatars.
- Cabins CRUD with image upload to Supabase storage, discounts, and occupancy details.
- Booking lifecycle: filter/sort/paginate, view booking detail, delete, and run check-in/check-out flows (incl. optional breakfast charges).
- Operations dashboard with date range filter, KPIs, and sales/occupancy charts built with Recharts.
- Property settings management (min/max nights, max guests, breakfast price) plus staff user management.
- Dark mode toggle, responsive layout, toasts for feedback, and React Query-powered caching for fast navigation.

## Tech Stack
- React 19, Vite 7, React Router 7, styled-components
- @tanstack/react-query for server state, react-hot-toast for notifications
- Supabase (Postgres + Auth + Storage) as backend
- date-fns, recharts, react-hook-form, react-error-boundary
- ESLint 9 for linting

## Prerequisites
- Node.js 18+ and npm
- Supabase project with tables/bucket that match the app (cabins, guests, bookings, settings, users + `cabin-images` storage). Sample seed data lives in `src/data`.
- Supabase anon key and project URL (update the values in `src/services/supabase.js`; consider moving them to env variables before deploying).

## Getting Started
1) Install dependencies  
`npm install`

2) Configure Supabase  
Edit `src/services/supabase.js` with your Supabase URL and anon key. Ensure your database schema matches the queries in `src/services/`.

3) (Optional) Seed sample data  
`src/data/Uploader.jsx` is a helper component that can wipe/seed cabins, guests, and bookings into Supabase. Temporarily render it in a page, trigger the upload buttons, then remove it again.

4) Run the app  
`npm run dev` and open the printed localhost URL.

## Scripts
- `npm run dev` – start Vite dev server
- `npm run build` – production build to `dist`
- `npm run preview` – preview the production build locally
- `npm run lint` – run ESLint

## Deployment Notes
- The Supabase URL/key must be provided at build time; avoid committing service keys. With Vite, env vars should be prefixed with `VITE_` and read via `import.meta.env`.
- The app expects the Supabase storage bucket name used in `src/services/apiImages.js` (currently `cabin-images`) to exist with appropriate public policies.

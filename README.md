# Vote Counter

A lightweight React + TypeScript vote counter with a clean card layout, mobile-friendly responsiveness, and instant leader updates.

## Features
- 🗳️ One-tap voting per candidate
- 🏅 Live leader highlight
- 🔄 Single-click reset
- 📱 Responsive layout with touch-friendly buttons
- 🎨 Simple, friendly styling (no design changes needed)

## Tech Stack
- React + TypeScript
- Vite (recommended dev server)
- CSS (plain, no frameworks)

## Getting Started

### Prerequisites
- Node.js (LTS recommended)
- npm or pnpm or yarn

### Install & Run
```bash
npm install
npm run dev
# or with pnpm
# pnpm install
# pnpm dev
```

### Build
```bash
npm run build
```

## Project Structure (core bits)
- `src/App.tsx` – main app layout, winner logic, reset
- `src/CandidateList.tsx` – renders candidate buttons and votes
- `src/App.css` – styling and mobile responsiveness

## How It Works
- Votes are stored in component state (`votes: number[]`).
- `handleVote` increments the selected candidate’s count.
- The leader is derived from `Math.max(...votes)` and displayed in the header.
- `resetVote` zeros the array for a fresh start.

## Customization
- Add or remove names in `candidates` (array in `App.tsx`).
- Adjust styles in `App.css` (colors, spacing, radii).
- Tweak responsive breakpoints in the media queries.

## Scripts
- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview the production build

## Notes
- Keep candidate names unique to avoid key collisions.
- Ensure TypeScript types stay in sync if you change the data shape.

## License
MIT
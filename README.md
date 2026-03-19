# UWHMC Public Policy & Advocacy Dashboard

Public Policy & Advocacy Dashboard for **United Way of Harvey & Marion Counties**, built to track the 2026 Kansas Legislative Session.

## What It Does

This dashboard is an internal advocacy tool that brings together:

- **Policy Agenda** — UWHMC's nine priority areas (housing, health, food security, childcare, transportation, literacy, economic stability, civic engagement, disaster response)
- **Testimony Record** — All testimony submitted by UWHMC during the session, with position, key excerpts, supporting data, and links to video testimony
- **Bill Tracker** — 20+ active bills filtered by category and impact (positive/negative), with flags for bills where UWHMC has testified
- **Community Data** — Harvey & Marion County snapshots from County Health Rankings, ALICE, and Child Care Aware Kansas
- **External Resources** — Links to KHI, Kansas Appleseed, ALICE Watch, KanFocus, and the KS Legislature

## Data Sources

- [Kansas Health Institute](https://www.khi.org/topics/kansas-legislature/) — Weekly Health at the Capitol summaries
- [Kansas Appleseed](https://www.kansasappleseed.org/legislative-testimony/) — Legislative testimony and advocacy
- [United for ALICE](https://www.unitedforalice.org/) — ALICE household data
- [Child Care Aware of Kansas](https://ks.childcareaware.org/) — Point-in-time child care data
- [County Health Rankings](https://www.countyhealthrankings.org/) — 2025 county-level health indicators

## Getting Started

```bash
# Install dependencies
npm install

# Run locally
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Updating Data

All bill data, testimony records, community stats, and policy agenda items are defined as JavaScript objects at the top of `src/Dashboard.jsx`. To update for a new week or session:

1. **Bills** — Edit the `ACTIVE_BILLS` array. Each bill has `bill`, `desc`, `impact` (Positive/Negative), `cat` (HOUSING, HEALTH, FOOD, CHILDCARE, TAXES, OTHER), `status`, and `testified` (boolean).

2. **Testimony** — Edit the `TESTIMONY` array. Include `bill`, `title`, `date`, `position`, `type` (Written/Verbal), `committee`, `category`, `excerpt`, `keyData`, `status`, and optionally `videoUrl`.

3. **Community Data** — Edit the `COMMUNITY_DATA` array.

4. **Policy Agenda** — Edit `POLICY_AGENDA` if priorities change between sessions.

5. **Header date** — Update the session date string in the header JSX near the bottom of the file.

## Tech Stack

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Antonio](https://fonts.google.com/specimen/Antonio) + [Palanquin](https://fonts.google.com/specimen/Palanquin) (Google Fonts, per United Way brand guidelines)
- Custom SVG line icons (no external icon library)
- United Way green brand palette

## Deployment

The production build (`npm run build`) outputs static files to `dist/`. These can be hosted anywhere: Vercel, Netlify, GitHub Pages, or a simple web server.

For GitHub Pages, add to `vite.config.js`:

```js
export default defineConfig({
  base: "/uwhmc-advocacy-dashboard/",
  plugins: [react()],
});
```

## License

Internal use — United Way of Harvey & Marion Counties.

---

204 W 6th St, Newton, KS 67114 · (316) 283-7101 · [uwhmc.org](https://uwhmc.org)

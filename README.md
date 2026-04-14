# UWHMC Public Policy & Advocacy Dashboard

Public Policy & Advocacy Dashboard for **United Way of Harvey & Marion Counties**, tracking the 2026 Kansas Legislative Session.

**Current Status:** Session adjourned Sine Die. First Adjournment was March 27, 2026. Veto Session began April 9, 2026.

## What It Does

- **Policy Agenda** — 9 priority areas aligned with ALICE household needs
- **Testimony Record** — All 4 testimonies submitted by UWHMC (SB 369, SB 363, HB 2768, HB 2357) with excerpts, data, and video links
- **Bill Tracker** — 25 active bills filterable by category and impact, with flags for UWHMC testimony and session-end status
- **Community Data** — Harvey & Marion County snapshots
- **External Resources** — KHI, Kansas Appleseed, ALICE Watch, KanFocus, KS Legislature

## Getting Started

```bash
npm install
npm run dev        # Local development
npm run build      # Production build
npm run preview    # Preview production build
```

## Updating Data

All data lives in clearly labeled arrays at the top of `src/Dashboard.jsx`:

- `ACTIVE_BILLS` — Each bill has `bill`, `desc`, `impact`, `cat`, `status`, `testified`
- `TESTIMONY` — Includes `excerpt`, `keyData`, `status`, `videoUrl`
- `COMMUNITY_DATA` — County-level stats
- `POLICY_AGENDA` — Nine priority areas

## Data Sources

- [Kansas Health Institute](https://www.khi.org/topics/kansas-legislature/) — Health at the Capitol weekly summaries
- [Kansas Appleseed](https://www.kansasappleseed.org/legislative-testimony/) — Advocacy and testimony
- [Kansas Action for Children](https://www.kac.org/) — ALICE Watch, Statehouse Snapshots
- [County Health Rankings](https://www.countyhealthrankings.org/) — 2025 county indicators
- [LegiScan](https://legiscan.com/KS) — Bill status tracking

## Changelog

### v1.1.0 (April 14, 2026)
- Updated all bill statuses through First Adjournment (Mar 27) and Veto Session (Apr 9)
- SB 363 contents tracked to CCR HB 2731; marked as sent to Governor
- HB 2357 updated: passed House 107-9, amendments noted (3-year expungement, sealing removed)
- SB 369, HB 2454/2768 marked as not advancing this session
- Added new bills: HB 2634 (habitability code), HB 2237 (child care tax credit), HB 2711 (food sales tax), SB 328/HB 2318 (flat tax)
- Action items box updated to post-session veto watch

### v1.0.0 (March 14, 2026)
- Initial release with 20 tracked bills, 4 testimonies, 9 policy priorities

## Tech Stack

React 18 · Vite · Antonio + Palanquin (Google Fonts) · Custom SVG line icons · United Way green brand palette

## License

Internal use — United Way of Harvey & Marion Counties.

---

204 W 6th St, Newton, KS 67114 · (316) 283-7101 · [uwhmc.org](https://uwhmc.org)

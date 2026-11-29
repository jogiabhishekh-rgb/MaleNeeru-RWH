# Male Neeru (ಮಳೆ ನೀರು) — Bengaluru Rainwater Harvesting Planner

> Rainwater harvesting sizing, cost payback and water-stress insights for Namma Bengaluru.

**Live demo:** https://male-neeru-rwh.vercel.app/

**Male Neeru** (Kannada for *rainwater*) is an interactive web app that helps Bengaluru residents, apartment complexes and institutions size a rainwater harvesting (RWH) system, estimate its cost and payback, and understand local water stress.

<!-- Add 2-3 screenshots or a short GIF here, e.g.
![Plan tab](docs/screenshots/plan.png)
-->

---

## Features

### 1. Rooftop harvesting and sizing engine
- Inputs: ward, plot dimensions (e.g. 60×40 ft, 30×40 ft), roof type (Concrete RCC, Mangalore tile, metal sheet), soil permeability and occupancy.
- Hydrological calculation using Bengaluru's ~970 mm annual rainfall baseline, 0.85 collection efficiency, a 15-day domestic non-drinking buffer (45 L/person/day) and a 25 mm design storm.
- Structural sizing: storage tank dimensions (1.5 : 1 aspect ratio), downpipe count, and recharge structure (borewell injection vs. percolation pit/trench).
- Indicative compliance check against BWSSB rainwater harvesting rules (see [Disclaimer](#disclaimer)).

### 2. Cost and payback scenarios
- Three trajectories: Conservative (0.6× tariff, 50% harvest cap), Base (1.0× tariff) and Optimistic (1.4× tariff, 80% utilisation).
- Compare savings against private tanker water (₹0.12/L), BWSSB piped water (₹0.04/L) or own borewell pumping (₹0.01/L).
- 10-year ROI chart with break-even point and annual tanker loads averted.

### 3. Water-stress map
- 17 representative Bengaluru wards/areas, including high-stress peripheral corridors such as Whitefield, Bellandur, Electronic City and Yelahanka.
- Layers: groundwater stress (0–100), Cauvery water coverage, open citizen grievances and action priority score.

### 4. Monsoon catchment profile
- Monthly harvest profile based on Bengaluru's bimodal rainfall (from ~2 mm in January to ~195 mm in September and ~180 mm in October).

### 5. Citizen grievance hub and community tracker
- Report waterlogging, overflowing stormwater drains, damaged RWH pits or drying borewells, routed to the relevant department.
- Log local installations and view citywide harvest totals and tanker trips saved.

### 6. Exportable summary
- Printable engineering summary of the plan from the export modal.

---

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 19, TypeScript |
| Styling | Tailwind CSS 4, Lucide React icons |
| Build tool | Vite |
| Calculations | Custom engine in `src/utils/calculator.ts` |
| Hosting | Vercel |

---

## Getting started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm

### Install and run

```bash
git clone https://github.com/jogiabhishekh-rgb/MaleNeeru-RWH.git
cd MaleNeeru-RWH
npm install
npm run dev
```

The dev server starts at `http://localhost:3000`.

### Other scripts

| Command | What it does |
| --- | --- |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Type-check with `tsc --noEmit` |

---

## Project structure

```
MaleNeeru-RWH/
├── src/
│   ├── components/
│   │   ├── Header.tsx                 # Navigation and helplines
│   │   ├── PlanTab.tsx                # RWH calculator and property inputs
│   │   ├── CostScenariosTab.tsx       # ROI and payback scenarios
│   │   ├── StressMapTab.tsx           # Ward water-stress map
│   │   ├── MonthlyHarvestTab.tsx      # Monsoon rainfall distribution
│   │   ├── CommunityImpactTab.tsx     # Citizen installation registry
│   │   ├── CitizenReportTab.tsx       # Grievance reporting hub
│   │   ├── ArchitectureVisualizer.tsx # Cross-section structural diagram
│   │   └── ExportSummaryModal.tsx     # Printable engineering summary
│   ├── data/
│   │   └── bengaluruData.ts           # Ward stress data and monthly rain baselines
│   ├── utils/
│   │   └── calculator.ts              # Hydrological and structural sizing logic
│   ├── types/
│   │   └── rwh.ts                     # TypeScript interfaces
│   ├── App.tsx                        # Main layout and tab router
│   └── main.tsx                       # Entry point
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
├── LICENSE
└── README.md
```

---

## Methodology and assumptions

The core logic lives in `src/utils/calculator.ts`. In summary:

```
Annual harvestable volume (L) = Catchment area (m²) × Annual rainfall (mm) × Runoff coefficient × Collection efficiency
```

| Parameter | Value used | Notes |
| --- | --- | --- |
| Annual rainfall | ~970 mm | Bengaluru baseline |
| Collection efficiency | 0.85 | Accounts for first-flush and losses |
| Runoff coefficient | Varies by roof type | Concrete RCC, Mangalore tile, metal sheet |
| Domestic non-drinking demand | 45 L/person/day | Used for the storage buffer |
| Storage buffer | 15 days | Tank sized from demand over the buffer period |
| Design storm | 25 mm | Used for sizing downpipes and recharge structures |
| Tank aspect ratio | 1.5 : 1 | For dimensioning |

**Data sources:** ward stress scores, grievance counts and tariffs in `src/data/bengaluruData.ts` are illustrative planning values, not official statistics. Add citations here as you source them, for example IMD rainfall normals, BWSSB tariff orders and groundwater board reports.

---

## Disclaimer

Results are **estimates for planning and education only**. They are not a substitute for a site survey, a licensed engineer's design or official approval from BWSSB or the relevant municipal authority. Compliance checks reflect rules as understood when the app was built; always confirm against the current bylaws and notifications before acting. Helpline numbers and department names may change, so verify them before use.

---

## Helplines (Bengaluru)

- **BWSSB (water supply and sewerage):** 1916
- **Municipal control room:** check the current number on the official Greater Bengaluru Authority / BBMP website

---

## Roadmap

- [ ] Unit tests for the calculation engine
- [ ] CI workflow (lint and build on every push)
- [ ] Source citations for all datasets
- [ ] Persistent storage for the community tracker

---

## Contributing

Issues and pull requests are welcome. For larger changes, please open an issue first to discuss what you would like to change.

---

## License

Released under the [MIT License](LICENSE).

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

All logic lives in [`src/utils/calculator.ts`](src/utils/calculator.ts) and is covered by unit tests (`npm test`). Constants (runoff coefficients, tariffs, monthly rainfall, area data) live in [`src/data/bengaluruData.ts`](src/data/bengaluruData.ts).

### Harvest and demand

```
Annual harvest (L)  = Rainfall (mm) × Roof area (m²) × Runoff coefficient × 0.85 collection efficiency
Annual demand (L)   = People × 45 L/person/day × 365
Usable harvest (L)  = min( Annual harvest × 65% , Annual demand )
```

| Parameter | Value | Notes |
| --- | --- | --- |
| Annual rainfall | 970 mm | Default; user can override |
| Collection efficiency | 0.85 | Covers first flush and losses |
| Runoff coefficient | RCC 0.80 · Clay/Mangalore tile 0.75 · Metal sheet 0.90 · Asbestos/cement sheet 0.85 | By roof surface |
| Non-drinking demand | 45 L/person/day | Default; user can override |
| Share of harvest actually used | 65% | Default; user can override |
| Design storm | 25 mm | Default; user can override |

### Storage tank and structures

- **Tank volume** = the smaller of (15 days of non-drinking demand) and (design-storm runoff volume), rounded to 0.5 m³, minimum 1 m³.
- **Tank shape:** water depth 1.5 m (2.0 m above 10 m³), plan length : width = 1.5 : 1.
- **Recharge structure** (first rule that applies):
  1. Existing borewell **and** area stress index ≥ 50 → recharge well
  2. Soil drains well **and** ≥ 50 sq ft open ground → recharge pit
  3. Otherwise → storage tank with safe overflow
- **Recharge volume** = 50% of the design-storm volume. Pits assume 0.35 void ratio and a 1.2 m dia × 3.0 m deep pit (3.39 m³). More than 4 pits switches to a trench (1.0 m × 1.5 m section).
- **Downpipes:** one 100 mm downpipe per 50 m² of roof, minimum 1.

### Cost model (indicative)

| Item | Range |
| --- | --- |
| Storage tank | ₹9 – ₹16 per litre of capacity |
| Recharge well | ₹30,000 – ₹70,000 |
| Recharge pit | ₹4,000 – ₹8,000 per m³ of pit volume |
| Safe overflow only | ₹3,000 – ₹7,000 |
| Gutters, filter, plumbing | ₹6,000 – ₹12,000 + ₹80 – ₹160 per m² of roof |
| Contingency | 10% |
| Yearly upkeep | 2% (low) – 4% (high) of install cost, minimum ₹1,500 / ₹3,000 |

### Payback scenarios

| Scenario | Tariff factor | Share of harvest used | Install and upkeep cost used |
| --- | --- | --- | --- |
| Conservative | 0.6× | at most 50% | high end |
| Base | 1.0× | 65% (or override) | midpoint |
| Optimistic | 1.4× | at least 80% | low end |

Simple payback = install cost ÷ (yearly saving − yearly upkeep). If the net saving is zero or negative, payback is shown as "never". A tanker load is assumed to be 12,000 L. The model uses constant prices and does not discount or escalate tariffs. It values only the water saved, not the benefit of groundwater recharge or flood reduction, so for people on cheap piped or borewell water the payback can be very long.

### Compliance indicator

- Plot ≥ 2,400 sq ft → "Likely required"
- Plot ≥ 1,200 sq ft **and** built 2021 or later → "Likely required"
- Otherwise → "Recommended / check"
- Dual-piping note is shown for apartments and non-residential buildings, or roof area ≥ 10,000 sq ft.

These thresholds are **indicative**. Verify them against the current BWSSB / municipal bylaws before relying on them.

### Area data and monthly profile

- The monthly profile scales a typical Bengaluru rainfall pattern (951 mm total) to the chosen annual rainfall.
- Area priority score = 0.6 × stress index + 8 × open reports (capped at 5), max 100.
- Area-level potential harvest assumes 80 m² roofs, 970 mm rainfall, runoff 0.80 and efficiency 0.85.

**Data sources:** ward stress scores, grievance counts and tariffs in `src/data/bengaluruData.ts` are illustrative planning values, not official statistics. Add citations here as you source them (IMD rainfall normals, BWSSB tariff orders, groundwater board reports).

---

## Disclaimer

Results are **estimates for planning and education only**. They are not a substitute for a site survey, a licensed engineer's design or official approval from BWSSB or the relevant municipal authority. Compliance checks reflect rules as understood when the app was built; always confirm against the current bylaws and notifications before acting. Helpline numbers and department names may change, so verify them before use.

---

## Helplines (Bengaluru)

- **BWSSB (water supply and sewerage):** 1916
- **Municipal control room:** check the current number on the official Greater Bengaluru Authority / BBMP website

---

## Roadmap

- [x] Unit tests for the calculation engine
- [ ] CI workflow (lint and build on every push)
- [ ] Source citations for all datasets
- [ ] Persistent storage for the community tracker

---

## Contributing

Issues and pull requests are welcome. For larger changes, please open an issue first to discuss what you would like to change.

---

## License

Released under the [MIT License](LICENSE).

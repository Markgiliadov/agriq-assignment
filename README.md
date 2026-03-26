# agriQ — Full Stack Developer Assignment

## Repository Structure

- **`docs/task1_backend_architecture.pdf`** — Task 1: Backend Architecture Design Document
- **`src/`** — Task 2: Operator Dashboard (React 19)

---

## Task 2 — Operator Dashboard

### Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

## Tech Stack

- **React 19** with Vite for fast development and builds
- **React Router v7** for client-side routing
- **Vanilla CSS** with CSS custom properties (no UI library — keeps it lightweight and customisable)
- **Mock data** hardcoded per the assignment specification

## Pages

### Sites (`/`)

Overview of all 4 storage piles. Each pile card shows current status, average temperature and moisture, and a problem summary if any sensors are out of range. Clicking a pile card expands a sensor detail panel showing all 30 sensor balls organised by layer (top / middle / bottom). Each sensor is clickable to see its individual readings.

### Alerts (`/alerts`)

All active alerts sorted by severity (critical first). Each alert clearly states:
- Which pile is affected
- Which sensors are involved and their readings
- What the current condition means
- **What the operator should do next** (in a highlighted action box)

Alerts can be acknowledged by the operator.

## Design Decisions

**Dark theme**: Grain storage facilities often have control rooms with reduced lighting. A dark UI reduces glare and eye strain during extended monitoring shifts.

**Operator-first design**: Large text for critical readings, colour-coded status at every level, and plain-language action recommendations. The operator should be able to walk in and know what to do within seconds.

**Layered sensor visualisation**: Sensors are grouped by their physical layer (bottom/middle/top) rather than shown in a flat list, because the layer position is operationally meaningful — bottom layer problems are harder to reach and indicate deeper issues.

**Combined risk matrix**: The risk logic implements the assignment requirement that high temperature + high moisture together is more dangerous than either alone (warning + warning = critical).

## Project Structure

```
src/
├── data/
│   └── mockData.js        # All pile & sensor data per assignment spec
├── components/
│   ├── Layout.jsx/css      # Top bar, navigation, global layout
│   ├── StatusBadge.jsx/css # Reusable OK/Warning/Critical badge
│   ├── PileCard.jsx/css    # Pile overview card
│   └── SensorGrid.jsx/css  # Layered sensor visualisation
├── pages/
│   ├── SitesPage.jsx/css   # Page 1: Sites overview
│   └── AlertsPage.jsx/css  # Page 2: Alerts list
├── App.jsx                 # Router setup
├── main.jsx                # Entry point
└── index.css               # Global styles & theme
```

## Building for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

# 2025 Lehi Lights Navigator

## Project Overview

A premium mobile-first navigation dashboard for discovering and navigating to verified Christmas light displays in Lehi and Utah County.

## Design Authority

**Concept**: "Midnight Tesla" — High-contrast dark mode with glassmorphism accents.

### Visual Principles

- Deep blacks (#0a0a0a) with gold/amber accents (#fbbf24)
- Frosted glass effect cards with backdrop blur
- Large, vehicle-friendly typography
- Minimal UI elements for distraction-free navigation

## Tech Stack

- **Core**: HTML5, CSS3 (Flexbox/Grid), Vanilla JavaScript
- **Mapping**: Leaflet.js (no API keys required)
- **Data**: Static JSON file with 22 verified locations

## Key Features

1. **Interactive Map** (40vh viewport): Leaflet map with custom gold markers
2. **Scrollable Card List** (60vh viewport): Location cards with FM frequency and navigation
3. **One-Tap Navigation**: Direct integration with Google Maps via `map_directions_link`

## Data Schema

Each location in `src/data/christmas_lights_locations.json` contains:

- `id`, `name`, `address`, `city`
- `description`, `type` (Park & Watch, Drive-by, Walk-Through)
- `music` (boolean), `fm` (frequency or "Check Sign" or null)
- `hours_start`, `hours_end`, `hours_display`
- `lat`, `lng` (coordinates)
- `verified_2025`, `confidence` (1-5)
- `map_directions_link` (Google Maps deep link)

## Layout Architecture

```
┌─────────────────────────────┐
│      HEADER (60px)          │
│   🎄 2025 Lehi Lights 🎄    │
├─────────────────────────────┤
│                             │
│     LEAFLET MAP (40vh)      │
│     Gold markers on dark    │
│                             │
├─────────────────────────────┤
│                             │
│   SCROLLABLE CARDS (60vh)   │
│   ┌───────────────────┐     │
│   │ FM 107.7 📻       │     │
│   │ Downey Family     │     │
│   │ Park & Watch      │     │
│   │ [NAVIGATE 📍]     │     │
│   └───────────────────┘     │
│                             │
└─────────────────────────────┘
```

## File Structure

```
christmas_lights/
├── index.html           # Main entry
├── src/
│   ├── css/
│   │   └── style.css    # Midnight Tesla theme
│   ├── js/
│   │   └── app.js       # Map & list logic
│   └── data/
│       └── christmas_lights_locations.json
└── docs/
    ├── PROJECT_BRIEF.md
    ├── ACTIVE_STATE.md
    └── TASKS.md
```

## Success Criteria

- [ ] Map loads with all 22 markers visible
- [ ] Cards display FM frequency prominently
- [ ] Navigate buttons trigger external Google Maps
- [ ] Fully responsive on 390x844 mobile viewport
- [ ] Premium "wow factor" aesthetic

# Air Quality Card

[![GitHub Release](https://img.shields.io/github/v/release/firstof9/ha-air-quality-card?style=for-the-badge)](https://github.com/firstof9/ha-air-quality-card/releases)
[![GitHub Downloads](https://img.shields.io/github/downloads/firstof9/ha-air-quality-card/total?style=for-the-badge)](https://github.com/firstof9/ha-air-quality-card/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/firstof9/ha-air-quality-card/lint.yml?branch=main&label=CI&style=for-the-badge)](https://github.com/firstof9/ha-air-quality-card/actions/workflows/lint.yml)
[![Home Assistant Marketplace](https://img.shields.io/badge/HA%20Marketplace-Custom-41BDF5.svg?style=for-the-badge&logo=homeassistant)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=firstof9&repository=ha-air-quality-card&category=plugin)
[![License](https://img.shields.io/github/license/firstof9/ha-air-quality-card?style=for-the-badge)](https://github.com/firstof9/ha-air-quality-card/blob/main/LICENSE)

**[Try the Interactive Live Demo & Full Documentation](https://firstof9.github.io/ha-air-quality-card/)**

A modern, highly customizable air quality card for Home Assistant with support for multiple pollutants, climate trends, compact 3×3 tiles, and an interactive expand/collapse feature.

## Screenshots

### Expanded View
![Expanded State](screenshots/expanded.png)

### Collapsed View
![Collapsed State](screenshots/collapsed.png)

### Visual Configuration
![Configuration Editor](screenshots/config.png)

## Installation

### Home Assistant Marketplace (Recommended)

[![Open your Home Assistant instance and open a repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=firstof9&repository=ha-air-quality-card&category=plugin)

1. Click the badge above, or open **Marketplace** in Home Assistant.
2. Open the three-dots menu in the top right corner and select **Custom repositories**.
3. Add `https://github.com/firstof9/ha-air-quality-card` with category **Dashboard**.
4. Search for **Air Quality Card** and click **Download**.

For manual installation and optional `mini-graph-card` trend graph requirements, see the [Installation & Requirements docs](https://firstof9.github.io/ha-air-quality-card/#install).

## Quick Start

```yaml
type: custom:air-quality-card
title: Living Room
aqi_entity: sensor.air_quality_index # Optional: if omitted, a 0-100 score is calculated from available pollutants
temp_entity: sensor.living_room_temperature
humid_entity: sensor.living_room_humidity
pm25_entity: sensor.living_room_pm2_5
pm10_entity: sensor.living_room_pm10
# Optional: pm1_entity, pm4_entity, voc_entity, co2_entity, nox_entity, radon_entity, default_expanded, compact
```

## Documentation

Full documentation and an interactive live preview are available on the [GitHub Pages site](https://firstof9.github.io/ha-air-quality-card/):

- **[Interactive Live Demo](https://firstof9.github.io/ha-air-quality-card/#demo)** — Try AQI mode, Score mode, 3×3 Compact Tile, Collapsed view, and Custom Thresholds live.
- **[Installation & Requirements](https://firstof9.github.io/ha-air-quality-card/#install)** — Home Assistant Marketplace, manual install, and optional `mini-graph-card` trend graphs.
- **[Supported Entities & Compact View](https://firstof9.github.io/ha-air-quality-card/#pollutants)** — All supported sensor options, optional entity behavior, and 3×3 Sections tile mode.
- **[Advanced Configuration](https://firstof9.github.io/ha-air-quality-card/#advanced)** — Radon `pCi/L` vs `Bq/m³` bands and custom VOC / NOx thresholds & baselines.
- **[Theming](https://firstof9.github.io/ha-air-quality-card/#theming)** — CSS custom properties (`-color` / `-text`) and Home Assistant theme overrides.

## Development

The card is written in TypeScript with [Lit](https://lit.dev) and bundled with [Rolldown](https://rolldown.rs). Source lives in `src/`; the committed `air-quality-card.js` at the repo root is the bundled output.

```bash
npm install        # install dev deps + lit
npm run typecheck  # tsc --noEmit (no JS emit, just type checking)
npm test           # run unit tests for the pure helpers
npm run build      # produce air-quality-card.js from src/
npm run build:watch  # rebuild on every save while iterating
```

CI runs `typecheck`, `build`, and `test` on every PR. The `build` job also fails CI if the committed bundle is out of sync with source.

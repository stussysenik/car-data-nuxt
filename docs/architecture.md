# Architecture

## Overview

car.data is a Nuxt 3 single-page application with a static data layer. All filtering and sorting happens client-side in a Vue composable.

## Data Flow

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  data/cars.ts │────▶│ composables/ │────▶│   pages/     │
│  (static)     │     │  useCars.ts  │     │  index.vue   │
└──────────────┘     └──────────────┘     └──────────────┘
                            │                     │
                            ▼                     ▼
                     ┌──────────────┐     ┌──────────────┐
                     │  FilterPanel │     │   CarCard    │
                     │  SearchBar   │     │   (grid)     │
                     └──────────────┘     └──────────────┘
```

## Key Modules

### `data/cars.ts`
- Exports the `Car` interface and a static `cars` array
- Single source of truth for all vehicle data
- Easy to swap for API calls later (see ADR 001)

### `composables/useCars.ts`
- `allCars` — reactive ref of all vehicles
- `makes`, `fuels` — computed unique values for filter dropdowns
- `priceRange` — computed min/max for price slider
- `filterAndSort(filters)` — pure function returning filtered + sorted results
- `getById(id)` — lookup for detail pages

### Components

| File | Responsibility |
|------|---------------|
| `SearchBar.vue` | Text input bound to `filters.search` |
| `FilterPanel.vue` | Make, fuel, price range, sort dropdowns |
| `CarCard.vue` | Vehicle card with price, mileage, meta |

### Layouts

`layouts/default.vue` provides the persistent chrome:
- Header with logo and nav
- Main slot for page content
- Footer with tagline

## Filtering Logic

The `filterAndSort` function applies filters in this order:
1. **Search** — case-insensitive match on make, model, year, color, location
2. **Make** — exact match dropdown
3. **Fuel** — exact match dropdown
4. **Price** — range filter (min/max)
5. **Sort** — one of: price-asc, price-desc, year-desc, mileage-asc

## Future Considerations

- **Pagination**: Add cursor-based pagination when dataset grows > 100 items
- **URL state**: Sync filters to query params for shareable searches
- **Server API**: Move data to `server/api/` routes with a database
- **Image storage**: Cloud storage (S3/R2) with Nuxt Image optimization

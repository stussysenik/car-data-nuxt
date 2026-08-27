# Contributing to car.data

Thanks for your interest. Here's how to contribute effectively.

## Development Setup

1. Fork and clone the repo
2. `pnpm install`
3. `pnpm dev` — app runs at `http://localhost:3000`

## Code Style

- **Vue**: Composition API with `<script setup lang="ts">`
- **CSS**: Tailwind utility classes — no custom CSS unless necessary
- **TypeScript**: Strict mode enabled; define interfaces for all data structures
- **Nuxt auto-imports**: Use composables, `ref`, `computed`, etc. without explicit imports

## Data Changes

All vehicle data lives in `data/cars.ts`. To add/edit listings:

1. Follow the existing `Car` interface
2. Keep `id` values unique strings
3. Use realistic UK pricing (GBP) and mileage (miles)

## Component Conventions

| Component | Purpose |
|-----------|---------|
| `CarCard.vue` | Display single vehicle in grid |
| `SearchBar.vue` | Search input (modeled) |
| `FilterPanel.vue` | Sidebar filter controls |

- Use `defineModel` for two-way binding between parent and child
- Keep components presentational; logic belongs in `composables/`

## Pull Requests

1. Create a feature branch (`git checkout -b feat/your-feature`)
2. Make focused, atomic commits
3. Ensure `npm run build` passes
4. Open PR with a clear description and screenshots if UI changes

## Commit Convention

```
feat: add vehicle detail page
fix: filter panel not resetting price range
refactor: extract price formatting to util
docs: update README with API routes
```

## Issues

Use GitHub Issues for bugs and feature requests. Include:
- Steps to reproduce (for bugs)
- Expected vs actual behavior
- Browser / environment details

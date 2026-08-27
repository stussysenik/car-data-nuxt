# car.data — Vehicle Marketplace

An essentialist car marketplace built with **Nuxt 3** and **Tailwind CSS**. Clean data, honest pricing, no noise.

## Features

- 🔍 **Full-text search** across make, model, year, color, and location
- 🎛️ **Filters** — make, fuel type, price range
- 📊 **Sort** — by price (asc/desc), year, mileage
- 📱 **Responsive** — mobile-first grid layout
- ⚡ **Lightweight** — static data, no API calls

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Nuxt 3 (Vue 3 composition API) |
| Styling | Tailwind CSS via `@nuxtjs/tailwindcss` |
| Language | TypeScript |
| Data | Static TS module (`data/cars.ts`) |

## Project Structure

```
car-idea-nuxt/
├── app.vue                  # Root shell
├── nuxt.config.ts           # Nuxt config + head meta
├── assets/                  # Tailwind entry styles
├── components/
│   ├── CarCard.vue          # Vehicle listing card
│   ├── SearchBar.vue        # Global search input
│   └── FilterPanel.vue      # Sidebar filters
├── composables/
│   └── useCars.ts           # Filter / sort logic + data access
├── data/
│   └── cars.ts              # Static car dataset (Car interface + array)
├── layouts/
│   └── default.vue          # App shell (header, nav, footer)
├── pages/
│   └── index.vue            # Homepage — search, filters, results grid
└── server/                  # API routes (future)
```

## Getting Started

This project uses **pnpm** as its package manager (enforced via `packageManager` field).

```bash
# Install dependencies
pnpm install

# Start dev server (hot reload)
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Generate static site
pnpm generate
```

> **Note**: If you don't have pnpm, install it via `npm install -g pnpm` or see [pnpm.io/installation](https://pnpm.io/installation).

## Data Model

Each car entry follows the `Car` interface in `data/cars.ts`:

```ts
interface Car {
  id: string
  make: string
  model: string
  year: number
  price: number          // GBP
  mileage: number        // miles
  fuel: 'petrol' | 'diesel' | 'electric' | 'hybrid'
  transmission: 'manual' | 'automatic'
  color: string
  location: string       // UK city
  listed: string         // ISO date
}
```

Currently ships with 12 UK listings. To add more, append to the `cars` array in `data/cars.ts`.

## Roadmap

- [ ] Vehicle detail page (`/car/[id]`)
- [ ] Favorites / watchlist
- [ ] Image support per listing
- [ ] Server-side API for dynamic inventory
- [ ] Price history / market comparison
- [ ] Dark mode

## License

MIT

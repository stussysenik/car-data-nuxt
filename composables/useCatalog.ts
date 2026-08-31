export interface Car {
  id: string
  make: string
  model: string
  trim: string | null
  year: number
  mileage_km: number
  price_czk: number
  fuel: string
  transmission: string
  body_type: string | null
  exterior_color: string | null
  image_url: string | null
  longevity_score: number
  avg_annual_repair_czk: number
  timeless: boolean
  timeless_note: string | null
  source_name: string | null
  source_url: string | null
  lat: number | null
  lng: number | null
  location_name: string | null
  market: {
    avg_price_czk: number
    min_price_czk: number
    max_price_czk: number
    total_listings: number
    price_vs_market_pct: number
  } | null
  repairs: RepairItem[]
}

export interface RepairItem {
  part: string
  category: string
  trigger_km: number
  cost_czk: number
  labor_hours: number | null
  difficulty: string | null
  cost_trend: string | null
  aftermarket_cost_czk: number | null
  used_cost_czk: number | null
}

export interface Pagination {
  page: number
  perPage: number
  total: number
  totalPages: number
}

export interface CarsResponse {
  items: Car[]
  pagination: Pagination
  stats: {
    total_cars: number
    total_makes: number
    avg_longevity: number
    avg_price_czk: number
    avg_annual_repair_czk: number
    total_repairs: number
  }
}

export interface Facets {
  makes: string[]
  fuels: string[]
  bodies: string[]
  transmissions: string[]
  priceMin: number
  priceMax: number
  longevityMin: number
  longevityMax: number
}

export interface CatalogFilters {
  q: string
  make: string
  fuel: string
  body: string
  transmission: string
  minPrice: number
  maxPrice: number
  minLongevity: number
  timeless: boolean
  sort: string
  page: number
  perPage: number
}

export const DEFAULT_FILTERS: CatalogFilters = {
  q: '',
  make: '',
  fuel: '',
  body: '',
  transmission: '',
  minPrice: 0,
  maxPrice: 0,
  minLongevity: 0,
  timeless: false,
  sort: 'longevity_desc',
  page: 1,
  perPage: 12
}

export function useCatalog() {
  const filters = ref<CatalogFilters>({ ...DEFAULT_FILTERS })
  const data = ref<CarsResponse | null>(null)
  const facets = ref<Facets | null>(null)
  const loading = ref(false)

  async function fetchCars() {
    loading.value = true
    const params = new URLSearchParams()
    if (filters.value.q) params.set('q', filters.value.q)
    if (filters.value.make) params.set('make', filters.value.make)
    if (filters.value.fuel) params.set('fuel', filters.value.fuel)
    if (filters.value.body) params.set('body', filters.value.body)
    if (filters.value.transmission) params.set('transmission', filters.value.transmission)
    if (filters.value.minPrice) params.set('minPrice', String(filters.value.minPrice))
    if (filters.value.maxPrice && filters.value.maxPrice < (facets.value?.priceMax ?? Infinity)) params.set('maxPrice', String(filters.value.maxPrice))
    if (filters.value.minLongevity) params.set('minLongevity', String(filters.value.minLongevity))
    if (filters.value.timeless) params.set('timeless', 'true')
    if (filters.value.sort !== 'longevity_desc') params.set('sort', filters.value.sort)
    if (filters.value.page > 1) params.set('page', String(filters.value.page))
    if (filters.value.perPage !== 12) params.set('perPage', String(filters.value.perPage))

    const result = await $fetch<CarsResponse>(`/api/cars?${params.toString()}`)
    data.value = result
    loading.value = false
  }

  async function fetchFacets() {
    facets.value = await $fetch<Facets>('/api/facets')
    if (filters.value.maxPrice === 0 && facets.value.priceMax) {
      filters.value.maxPrice = facets.value.priceMax
    }
    if (filters.value.minPrice === 0 && facets.value.priceMin) {
      filters.value.minPrice = facets.value.priceMin
    }
  }

  function resetFilters() {
    filters.value = {
      ...DEFAULT_FILTERS,
      maxPrice: facets.value?.priceMax ?? 0,
      minPrice: facets.value?.priceMin ?? 0,
      perPage: filters.value.perPage
    }
  }

  return { filters, data, facets, loading, fetchCars, fetchFacets, resetFilters }
}

export function formatCzk(amount: number): string {
  if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M Kč`
  if (amount >= 1000) return `${(amount / 1000).toFixed(0)}K Kč`
  return `${amount} Kč`
}

export function formatKm(km: number): string {
  if (km >= 1000) return `${(km / 1000).toFixed(0)}k km`
  return `${km} km`
}

export function longevityColor(score: number): string {
  if (score >= 90) return 'text-emerald-600'
  if (score >= 80) return 'text-lime-600'
  if (score >= 70) return 'text-yellow-600'
  if (score >= 60) return 'text-orange-600'
  return 'text-red-600'
}

export function longevityBg(score: number): string {
  if (score >= 90) return 'bg-emerald-500'
  if (score >= 80) return 'bg-lime-500'
  if (score >= 70) return 'bg-yellow-500'
  if (score >= 60) return 'bg-orange-500'
  return 'bg-red-500'
}

export function marketBadge(pct: number): { label: string; color: string } {
  if (pct <= -10) return { label: `${pct}% below market`, color: 'bg-emerald-100 text-emerald-700' }
  if (pct < 0) return { label: `${pct}% below`, color: 'bg-emerald-50 text-emerald-600' }
  if (pct <= 5) return { label: 'Market price', color: 'bg-zinc-100 text-zinc-600' }
  if (pct <= 15) return { label: `+${pct}% above`, color: 'bg-orange-50 text-orange-600' }
  return { label: `+${pct}% above market`, color: 'bg-red-100 text-red-700' }
}

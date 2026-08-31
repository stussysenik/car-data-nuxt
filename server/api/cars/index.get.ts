import { getAllCars, getCarById, getDatabaseStats } from '../../db'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const cars = getAllCars()

  // Filtering
  let filtered = [...cars]

  if (query.make) {
    filtered = filtered.filter(c => c.make === query.make)
  }
  if (query.fuel) {
    filtered = filtered.filter(c => c.fuel === query.fuel)
  }
  if (query.body) {
    filtered = filtered.filter(c => c.body_type === query.body)
  }
  if (query.transmission) {
    filtered = filtered.filter(c => c.transmission === query.transmission)
  }
  if (query.q) {
    const q = (query.q as string).toLowerCase()
    filtered = filtered.filter(c =>
      `${c.make} ${c.model} ${c.trim ?? ''} ${c.exterior_color ?? ''} ${c.timeless_note ?? ''}`.toLowerCase().includes(q)
    )
  }
  if (query.minPrice) {
    filtered = filtered.filter(c => c.price_czk >= Number(query.minPrice))
  }
  if (query.maxPrice) {
    filtered = filtered.filter(c => c.price_czk <= Number(query.maxPrice))
  }
  if (query.minLongevity) {
    filtered = filtered.filter(c => c.longevity_score >= Number(query.minLongevity))
  }
  if (query.timeless === 'true') {
    filtered = filtered.filter(c => c.timeless)
  }

  // Sorting
  const sort = (query.sort as string) ?? 'longevity_desc'
  switch (sort) {
    case 'price_asc': filtered.sort((a, b) => a.price_czk - b.price_czk); break
    case 'price_desc': filtered.sort((a, b) => b.price_czk - a.price_czk); break
    case 'year_desc': filtered.sort((a, b) => b.year - a.year); break
    case 'year_asc': filtered.sort((a, b) => a.year - b.year); break
    case 'mileage_asc': filtered.sort((a, b) => a.mileage_km - b.mileage_km); break
    case 'longevity_desc': default: filtered.sort((a, b) => b.longevity_score - a.longevity_score); break
  }

  // Pagination
  const page = Number(query.page) || 1
  const perPage = Number(query.perPage) || 12
  const total = filtered.length
  const totalPages = Math.ceil(total / perPage)
  const start = (page - 1) * perPage
  const items = filtered.slice(start, start + perPage)

  return {
    items,
    pagination: { page, perPage, total, totalPages },
    stats: getDatabaseStats()
  }
})

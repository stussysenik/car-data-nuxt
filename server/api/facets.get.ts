import { getAllCars } from '../db'

export default defineEventHandler(() => {
  const cars = getAllCars()

  const makes = [...new Set(cars.map(c => c.make))].sort()
  const fuels = [...new Set(cars.map(c => c.fuel))].sort()
  const bodies = [...new Set(cars.map(c => c.body_type).filter(Boolean))].sort() as string[]
  const transmissions = [...new Set(cars.map(c => c.transmission))].sort()
  const priceMin = Math.min(...cars.map(c => c.price_czk))
  const priceMax = Math.max(...cars.map(c => c.price_czk))
  const longevityMin = Math.min(...cars.map(c => c.longevity_score))
  const longevityMax = Math.max(...cars.map(c => c.longevity_score))

  return { makes, fuels, bodies, transmissions, priceMin, priceMax, longevityMin, longevityMax }
})

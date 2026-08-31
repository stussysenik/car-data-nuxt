import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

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

const DATA_DIR = resolve(process.cwd(), 'server/data')
let _cars: Car[] | null = null

function getCars(): Car[] {
  if (_cars) return _cars

  const raw = JSON.parse(readFileSync(resolve(DATA_DIR, 'cars.enriched.json'), 'utf-8'))

  _cars = raw.map((c: Record<string, unknown>) => {
    const car: Car = {
      id: c.id as string, make: c.make as string, model: c.model as string,
      trim: (c.trim as string) ?? null, year: c.year as number, mileage_km: c.mileage_km as number,
      price_czk: c.price_czk as number, fuel: c.fuel as string, transmission: c.transmission as string,
      body_type: (c.body_type as string) ?? null, exterior_color: (c.exterior_color as string) ?? null,
      image_url: (c.image_url as string) ?? null, longevity_score: c.longevity_score as number,
      avg_annual_repair_czk: c.avg_annual_repair_czk as number, timeless: Boolean(c.timeless),
      timeless_note: (c.timeless_note as string) ?? null, source_name: (c.source_name as string) ?? null,
      source_url: (c.source_url as string) ?? null, lat: (c.lat as number) ?? null, lng: (c.lng as number) ?? null,
      location_name: (c.location_name as string) ?? null,
      market: (c.market as Car['market']) ?? null,
      repairs: []
    }

    const failures = (c.common_failures as Array<Record<string, unknown>>) ?? []
    car.repairs = failures.map((f) => ({
      part: f.part as string, category: (f.category as string) ?? 'other',
      trigger_km: f.trigger_km as number, cost_czk: f.cost_czk as number,
      labor_hours: (f.labor_hours as number) ?? null, difficulty: (f.difficulty as string) ?? null,
      cost_trend: (f.cost_trend as string) ?? null,
      aftermarket_cost_czk: (f.aftermarket_cost_czk as number) ?? null,
      used_cost_czk: (f.used_cost_czk as number) ?? null
    }))

    return car
  })

  return _cars
}

export function getAllCars(): Car[] {
  return getCars()
}

export function getCarById(id: string): Car | null {
  return getCars().find(c => c.id === id) ?? null
}

export function getDatabaseStats() {
  const cars = getCars()
  const totalCars = cars.length
  const totalMakes = new Set(cars.map(c => c.make)).size
  const avgLongevity = Math.round(cars.reduce((s, c) => s + c.longevity_score, 0) / totalCars)
  const avgPrice = Math.round(cars.reduce((s, c) => s + c.price_czk, 0) / totalCars)
  const avgRepair = Math.round(cars.reduce((s, c) => s + c.avg_annual_repair_czk, 0) / totalCars)
  const totalRepairs = cars.reduce((s, c) => s + c.repairs.length, 0)

  return {
    total_cars: totalCars, total_makes: totalMakes, avg_longevity: avgLongevity,
    avg_price_czk: avgPrice, avg_annual_repair_czk: avgRepair, total_repairs: totalRepairs
  }
}

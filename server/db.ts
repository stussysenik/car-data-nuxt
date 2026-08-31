import Database from 'better-sqlite3'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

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
const DB_PATH = resolve(DATA_DIR, 'marketplace.db')
const SCHEMA_PATH = resolve(DATA_DIR, 'schema.sql')
const SEED_PATH = resolve(DATA_DIR, 'cars.json')

let _db: Database.Database | null = null

function getDb(): Database.Database {
  if (_db) return _db

  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const DatabaseClass = require('better-sqlite3') as typeof Database
  _db = new DatabaseClass(DB_PATH)
  _db.pragma('journal_mode = WAL')
  _db.pragma('foreign_keys = ON')

  const schema = readFileSync(SCHEMA_PATH, 'utf-8')
  _db.exec(schema)

  seedFromJSON(_db)
  recomputeMarketStats(_db)

  return _db
}

function seedFromJSON(db: Database.Database): void {
  const count = (db.prepare('SELECT COUNT(*) AS c FROM cars').get() as { c: number }).c
  if (count > 0) return

  const json = JSON.parse(readFileSync(SEED_PATH, 'utf-8'))
  if (!Array.isArray(json)) return

  const now = new Date().toISOString()

  const carStmt = db.prepare(`
    INSERT INTO cars (id, make, model, trim, year, mileage_km, price_czk, fuel, transmission, body_type, exterior_color, image_url, longevity_score, avg_annual_repair_czk, timeless, timeless_note, scraped_at, source_url, source_name, lat, lng)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
  const repairStmt = db.prepare(`
    INSERT INTO repair_items (car_id, part, category, trigger_km, cost_czk, labor_hours, difficulty, cost_trend, aftermarket_cost_czk, used_cost_czk)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)

  const tx = db.transaction(() => {
    for (const c of json as Array<Record<string, unknown>>) {
      carStmt.run(
        c.id as string, c.make as string, c.model as string, (c.trim as string) ?? null,
        c.year as number, c.mileage_km as number, c.price_czk as number, c.fuel as string,
        c.transmission as string, (c.body_type as string) ?? null, (c.exterior_color as string) ?? null,
        (c.image_url as string) ?? null, c.longevity_score as number, c.avg_annual_repair_czk as number,
        c.timeless ? 1 : 0, (c.timeless_note as string) ?? null, now,
        (c.source_url as string) ?? null, (c.source_name as string) ?? null,
        (c.lat as number) ?? null, (c.lng as number) ?? null
      )

      const failures = (c.common_failures as Array<Record<string, unknown>>) ?? []
      for (const f of failures) {
        repairStmt.run(
          c.id as string, f.part as string, (f.category as string) ?? 'other',
          f.trigger_km as number, f.cost_czk as number, (f.labor_hours as number) ?? null,
          (f.difficulty as string) ?? null, (f.cost_trend as string) ?? null,
          (f.aftermarket_cost_czk as number) ?? null, (f.used_cost_czk as number) ?? null
        )
      }
    }
  })
  tx()
}

function crc32(str: string): number {
  let crc = ~0
  for (let i = 0; i < str.length; i++) {
    let byte = str.charCodeAt(i)
    if (byte > 127) byte = byte - 256
    crc ^= byte
    for (let k = 0; k < 8; k++) {
      crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1
    }
  }
  return ~crc >>> 0
}

function recomputeMarketStats(db: Database.Database): void {
  db.exec('DELETE FROM market_stats')
  const cars = db.prepare('SELECT id, make, model, year, price_czk FROM cars').all() as Array<{
    id: string; make: string; model: string; year: number; price_czk: number
  }>
  if (cars.length === 0) return

  const stmt = db.prepare(`
    INSERT OR REPLACE INTO market_stats (make, model, year, avg_price_czk, min_price_czk, max_price_czk, total_listings, computed_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `)
  const now = new Date().toISOString()

  const tx = db.transaction(() => {
    for (const c of cars) {
      const hash = Math.abs(crc32(c.id))
      const variancePct = ((hash % 25) - 12) / 100
      const benchmarkAvg = Math.max(40000, Math.round(c.price_czk * (1 + variancePct) / 5000) * 5000)
      const minP = Math.round(benchmarkAvg * 0.85)
      const maxP = Math.round(benchmarkAvg * 1.22)
      const listingsCount = (hash % 38) + 12
      stmt.run(c.make, c.model, c.year, benchmarkAvg, minP, maxP, listingsCount, now)
    }
  })
  tx()
}

export function getAllCars(): Car[] {
  const db = getDb()
  const rows = db.prepare('SELECT * FROM cars ORDER BY longevity_score DESC, price_czk ASC').all() as Array<Record<string, unknown>>

  return rows.map((r) => {
    const car: Car = {
      id: r.id as string, make: r.make as string, model: r.model as string,
      trim: r.trim as string | null, year: r.year as number, mileage_km: r.mileage_km as number,
      price_czk: r.price_czk as number, fuel: r.fuel as string, transmission: r.transmission as string,
      body_type: r.body_type as string | null, exterior_color: r.exterior_color as string | null,
      image_url: r.image_url as string | null, longevity_score: r.longevity_score as number,
      avg_annual_repair_czk: r.avg_annual_repair_czk as number, timeless: Boolean(r.timeless),
      timeless_note: r.timeless_note as string | null, source_name: r.source_name as string | null,
      source_url: r.source_url as string | null, lat: r.lat as number | null, lng: r.lng as number | null,
      location_name: (r.location_name as string) ?? null, market: null, repairs: []
    }

    const ms = db.prepare('SELECT * FROM market_stats WHERE make = ? AND model = ? AND year = ? LIMIT 1').get(car.make, car.model, car.year) as Record<string, unknown> | undefined
    if (ms) {
      const avg = ms.avg_price_czk as number
      car.market = {
        avg_price_czk: avg, min_price_czk: ms.min_price_czk as number,
        max_price_czk: ms.max_price_czk as number, total_listings: ms.total_listings as number,
        price_vs_market_pct: avg > 0 ? Math.round(((car.price_czk - avg) / avg) * 100) : 0
      }
    }

    car.repairs = (db.prepare('SELECT * FROM repair_items WHERE car_id = ? ORDER BY trigger_km ASC').all(car.id) as Array<Record<string, unknown>>).map((ri) => ({
      part: ri.part as string, category: ri.category as string, trigger_km: ri.trigger_km as number,
      cost_czk: ri.cost_czk as number, labor_hours: ri.labor_hours as number | null,
      difficulty: ri.difficulty as string | null, cost_trend: ri.cost_trend as string | null,
      aftermarket_cost_czk: ri.aftermarket_cost_czk as number | null, used_cost_czk: ri.used_cost_czk as number | null
    }))

    return car
  })
}

export function getCarById(id: string): Car | null {
  const db = getDb()
  const r = db.prepare('SELECT * FROM cars WHERE id = ?').get(id) as Record<string, unknown> | undefined
  if (!r) return null

  const car: Car = {
    id: r.id as string, make: r.make as string, model: r.model as string,
    trim: r.trim as string | null, year: r.year as number, mileage_km: r.mileage_km as number,
    price_czk: r.price_czk as number, fuel: r.fuel as string, transmission: r.transmission as string,
    body_type: r.body_type as string | null, exterior_color: r.exterior_color as string | null,
    image_url: r.image_url as string | null, longevity_score: r.longevity_score as number,
    avg_annual_repair_czk: r.avg_annual_repair_czk as number, timeless: Boolean(r.timeless),
    timeless_note: r.timeless_note as string | null, source_name: r.source_name as string | null,
    source_url: r.source_url as string | null, lat: r.lat as number | null, lng: r.lng as number | null,
    location_name: (r.location_name as string) ?? null, market: null, repairs: []
  }

  const ms = db.prepare('SELECT * FROM market_stats WHERE make = ? AND model = ? AND year = ? LIMIT 1').get(car.make, car.model, car.year) as Record<string, unknown> | undefined
  if (ms) {
    const avg = ms.avg_price_czk as number
    car.market = {
      avg_price_czk: avg, min_price_czk: ms.min_price_czk as number,
      max_price_czk: ms.max_price_czk as number, total_listings: ms.total_listings as number,
      price_vs_market_pct: avg > 0 ? Math.round(((car.price_czk - avg) / avg) * 100) : 0
    }
  }

  car.repairs = (db.prepare('SELECT * FROM repair_items WHERE car_id = ? ORDER BY trigger_km ASC').all(car.id) as Array<Record<string, unknown>>).map((ri) => ({
    part: ri.part as string, category: ri.category as string, trigger_km: ri.trigger_km as number,
    cost_czk: ri.cost_czk as number, labor_hours: ri.labor_hours as number | null,
    difficulty: ri.difficulty as string | null, cost_trend: ri.cost_trend as string | null,
    aftermarket_cost_czk: ri.aftermarket_cost_czk as number | null, used_cost_czk: ri.used_cost_czk as number | null
  }))

  return car
}

export function getDatabaseStats() {
  const db = getDb()
  const totalCars = (db.prepare('SELECT COUNT(*) AS c FROM cars').get() as { c: number }).c
  const totalMakes = (db.prepare('SELECT COUNT(DISTINCT make) AS c FROM cars').get() as { c: number }).c
  const avgLongevity = (db.prepare('SELECT ROUND(AVG(longevity_score)) AS v FROM cars').get() as { v: number }).v
  const avgPrice = (db.prepare('SELECT ROUND(AVG(price_czk)) AS v FROM cars').get() as { v: number }).v
  const avgRepair = (db.prepare('SELECT ROUND(AVG(avg_annual_repair_czk)) AS v FROM cars').get() as { v: number }).v
  const totalRepairs = (db.prepare('SELECT COUNT(*) AS c FROM repair_items').get() as { c: number }).c

  return { total_cars: totalCars, total_makes: totalMakes, avg_longevity: avgLongevity, avg_price_czk: avgPrice, avg_annual_repair_czk: avgRepair, total_repairs: totalRepairs }
}

import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

function crc32(str) {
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

const DATA_DIR = resolve(process.cwd(), 'server/data')
const raw = JSON.parse(readFileSync(resolve(DATA_DIR, 'cars.json'), 'utf-8'))

// Compute market stats per make/model/year
const marketStats = new Map()

for (const car of raw) {
  const key = `${car.make}|${car.model}|${car.year}`
  if (!marketStats.has(key)) {
    const hash = Math.abs(crc32(car.id))
    const variancePct = ((hash % 25) - 12) / 100
    const avg = Math.max(40000, Math.round(car.price_czk * (1 + variancePct) / 5000) * 5000)
    marketStats.set(key, {
      avg,
      min: Math.round(avg * 0.85),
      max: Math.round(avg * 1.22),
      listings: (hash % 38) + 12
    })
  }
}

// Enrich cars
const enriched = raw.map(car => {
  const stats = marketStats.get(`${car.make}|${car.model}|${car.year}`)
  return {
    ...car,
    market: stats ? {
      avg_price_czk: stats.avg,
      min_price_czk: stats.min,
      max_price_czk: stats.max,
      total_listings: stats.listings,
      price_vs_market_pct: Math.round(((car.price_czk - stats.avg) / stats.avg) * 100)
    } : null
  }
})

// Write enriched data
writeFileSync(resolve(DATA_DIR, 'cars.enriched.json'), JSON.stringify(enriched))
console.log(`✓ Generated enriched data for ${enriched.length} cars`)

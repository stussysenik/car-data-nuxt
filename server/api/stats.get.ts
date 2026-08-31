import { getDatabaseStats } from '../db'

export default defineEventHandler(() => {
  return getDatabaseStats()
})

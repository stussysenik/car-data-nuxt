import { getCarById } from '../../db'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, message: 'Missing car ID' })
  }

  const car = getCarById(id)
  if (!car) {
    throw createError({ statusCode: 404, message: 'Vehicle not found' })
  }

  return car
})

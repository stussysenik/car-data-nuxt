import { cars, type Car } from '~/data/cars'

export interface Filters {
  search: string
  make: string
  fuel: string
  minPrice: number
  maxPrice: number
  sortBy: 'price-asc' | 'price-desc' | 'year-desc' | 'mileage-asc'
}

export function useCars() {
  const allCars = ref(cars) as Ref<Car[]>

  const makes = computed(() => [...new Set(cars.map(c => c.make))].sort())
  const fuels = computed(() => [...new Set(cars.map(c => c.fuel))].sort())
  const priceRange = computed(() => ({
    min: Math.min(...cars.map(c => c.price)),
    max: Math.max(...cars.map(c => c.price))
  }))

  const filterAndSort = (filters: Filters): Car[] => {
    let result = [...allCars.value]

    // Search
    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(c =>
        `${c.make} ${c.model} ${c.year} ${c.color} ${c.location}`.toLowerCase().includes(q)
      )
    }

    // Make filter
    if (filters.make) {
      result = result.filter(c => c.make === filters.make)
    }

    // Fuel filter
    if (filters.fuel) {
      result = result.filter(c => c.fuel === filters.fuel)
    }

    // Price range
    result = result.filter(c => c.price >= filters.minPrice && c.price <= filters.maxPrice)

    // Sort
    switch (filters.sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break
      case 'price-desc': result.sort((a, b) => b.price - a.price); break
      case 'year-desc': result.sort((a, b) => b.year - a.year); break
      case 'mileage-asc': result.sort((a, b) => a.mileage - b.mileage); break
    }

    return result
  }

  const getById = (id: string): Car | undefined => cars.find(c => c.id === id)

  return { allCars, makes, fuels, priceRange, filterAndSort, getById }
}

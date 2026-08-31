<script setup lang="ts">
import { watch, onMounted } from 'vue'
import { useCatalog } from '~/composables/useCatalog'
import CarCard from '~/components/CarCard.vue'
import CatalogFiltersPanel from '~/components/CatalogFilters.vue'

const route = useRoute()
const router = useRouter()
const { filters, data, facets, loading, fetchCars, fetchFacets, resetFilters } = useCatalog()

// Sync URL query params → filters
function urlToFilters(): Partial<CatalogFilters> {
  const q = route.query
  return {
    q: (q.q as string) || '',
    make: (q.make as string) || '',
    fuel: (q.fuel as string) || '',
    body: (q.body as string) || '',
    transmission: (q.transmission as string) || '',
    minPrice: q.minPrice ? Number(q.minPrice) : 0,
    maxPrice: q.maxPrice ? Number(q.maxPrice) : 0,
    minLongevity: q.minLongevity ? Number(q.minLongevity) : 0,
    timeless: q.timeless === 'true',
    sort: (q.sort as string) || 'longevity_desc',
    page: q.page ? Number(q.page) : 1,
    perPage: q.perPage ? Number(q.perPage) : 12
  }
}

// Sync filters → URL query params
function filtersToUrl() {
  const q: Record<string, string> = {}
  if (filters.value.q) q.q = filters.value.q
  if (filters.value.make) q.make = filters.value.make
  if (filters.value.fuel) q.fuel = filters.value.fuel
  if (filters.value.body) q.body = filters.value.body
  if (filters.value.transmission) q.transmission = filters.value.transmission
  if (filters.value.minPrice && facets.value && filters.value.minPrice > facets.value.priceMin) q.minPrice = String(filters.value.minPrice)
  if (filters.value.maxPrice && facets.value && filters.value.maxPrice < facets.value.priceMax) q.maxPrice = String(filters.value.maxPrice)
  if (filters.value.minLongevity) q.minLongevity = String(filters.value.minLongevity)
  if (filters.value.timeless) q.timeless = 'true'
  if (filters.value.sort !== 'longevity_desc') q.sort = filters.value.sort
  if (filters.value.page > 1) q.page = String(filters.value.page)

  router.replace({ query: q })
}

let initialized = false

onMounted(async () => {
  Object.assign(filters.value, urlToFilters())
  await fetchFacets()
  initialized = true
  await fetchCars()
})

// Watch filters → update URL + refetch (skip until initialized)
watch(filters, () => {
  if (!initialized) return
  filtersToUrl()
  fetchCars()
}, { deep: true })

function goToCar(id: string) {
  navigateTo(`/car/${id}`)
}

function goToPage(page: number) {
  filters.value.page = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="min-h-screen bg-zinc-50">
    <!-- Header -->
    <header class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-14">
          <NuxtLink to="/" class="flex items-center gap-2">
            <span class="text-lg font-bold tracking-tight text-zinc-900">car<span class="text-zinc-400">.data</span></span>
          </NuxtLink>
          <div class="flex items-center gap-4 text-xs text-zinc-500">
            <span v-if="data" class="font-mono">{{ data.pagination.total }} vehicles</span>
            <NuxtLink to="/database" class="hover:text-zinc-700 transition">Database</NuxtLink>
          </div>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <!-- Filters -->
      <CatalogFiltersPanel v-model="filters" :facets="facets" class="mb-6" />

      <!-- Results -->
      <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <div v-for="i in 8" :key="i" class="aspect-[3/4] bg-zinc-100 rounded-2xl animate-pulse" />
      </div>

      <div v-else-if="data && data.items.length" class="space-y-6">
        <!-- Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <CarCard
            v-for="car in data.items"
            :key="car.id"
            :car="car"
            @click="goToCar"
          />
        </div>

        <!-- Pagination -->
        <div v-if="data.pagination.totalPages > 1" class="flex items-center justify-center gap-2 pt-4">
          <button
            :disabled="filters.page <= 1"
            @click="goToPage(filters.page - 1)"
            class="px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-50 transition"
          >
            Prev
          </button>
          <span class="text-xs text-zinc-500 font-mono px-2">
            {{ filters.page }} / {{ data.pagination.totalPages }}
          </span>
          <button
            :disabled="filters.page >= data.pagination.totalPages"
            @click="goToPage(filters.page + 1)"
            class="px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-50 transition"
          >
            Next
          </button>
        </div>
      </div>

      <!-- Empty -->
      <div v-else class="text-center py-24">
        <p class="text-zinc-400 text-sm">No vehicles match your criteria.</p>
        <button @click="resetFilters" class="mt-2 text-xs text-zinc-500 underline hover:text-zinc-700">
          Reset filters
        </button>
      </div>
    </main>
  </div>
</template>

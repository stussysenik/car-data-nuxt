<script setup lang="ts">
import type { Filters } from '~/composables/useCars'

const { filterAndSort, paginate, totalPages, priceRange } = useCars()

const filters = ref<Filters>({
  search: '',
  make: '',
  fuel: '',
  minPrice: priceRange.value.min,
  maxPrice: priceRange.value.max,
  sortBy: 'price-asc'
})

const currentPage = ref(1)

const allResults = computed(() => filterAndSort(filters.value))
const pageCount = computed(() => totalPages(allResults.value))

// Each spread shows 2 pages: odd on left, even on right
// Spread 1 = pages 1 (left) + 2 (right)
// Spread 2 = pages 3 (left) + 4 (right)
const currentSpread = computed(() => currentPage.value)

const leftPageNum = computed(() => (currentSpread.value - 1) * 2 + 1)
const rightPageNum = computed(() => (currentSpread.value - 1) * 2 + 2)

const leftCars = computed(() => paginate(allResults.value, leftPageNum.value))
const rightCars = computed(() => paginate(allResults.value, rightPageNum.value))

const totalVehicles = computed(() => allResults.value.length)

function prevSpread() {
  if (currentPage.value > 1) currentPage.value--
}

function nextSpread() {
  if (currentPage.value < pageCount.value) currentPage.value++
}

function goToCar(id: string) {
  navigateTo(`/car/${id}`)
}

// Reset to spread 1 when filters change
watch(filters, () => {
  currentPage.value = 1
}, { deep: true })
</script>

<template>
  <div class="max-w-4xl mx-auto px-6 py-8">
    <!-- Header -->
    <section class="mb-6">
      <h1 class="text-xl font-bold tracking-tight">Vehicle Catalog</h1>
      <p class="text-sm text-zinc-500 mt-0.5">{{ totalVehicles }} vehicles · Browse by the spread</p>
    </section>

    <!-- Search -->
    <div class="mb-4">
      <SearchBar v-model="filters.search" />
    </div>

    <!-- Filters -->
    <div class="mb-6">
      <FilterPanel v-model="filters" />
    </div>

    <!-- Book spread -->
    <div v-if="allResults.length" class="relative">
      <BookSpread
        :left-cars="leftCars"
        :right-cars="rightCars"
        :left-page-num="leftPageNum"
        :right-page-num="rightPageNum"
        :is-first-spread="currentSpread === 1"
        @select="goToCar"
      />

      <!-- Page flip navigation -->
      <PageFlip
        :current-page="currentSpread"
        :total-pages="Math.ceil(pageCount / 2)"
        @prev="prevSpread"
        @next="nextSpread"
      />
    </div>

    <!-- Empty state -->
    <div v-else class="text-center py-24">
      <p class="text-zinc-400 text-sm">No vehicles match your criteria.</p>
      <button
        @click="filters.search = ''; filters.make = ''; filters.fuel = ''"
        class="mt-2 text-xs text-zinc-500 underline hover:text-zinc-700"
      >
        Clear filters
      </button>
    </div>
  </div>
</template>

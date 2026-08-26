<script setup lang="ts">
import type { Filters } from '~/composables/useCars'

const { filterAndSort, priceRange } = useCars()

const filters = ref<Filters>({
  search: '',
  make: '',
  fuel: '',
  minPrice: priceRange.value.min,
  maxPrice: priceRange.value.max,
  sortBy: 'price-asc'
})

const results = computed(() => filterAndSort(filters.value))
const resultCount = computed(() => results.value.length)
</script>

<template>
  <div class="max-w-7xl mx-auto px-6 py-8">
    <!-- Hero / value prop -->
    <section class="mb-8">
      <h1 class="text-2xl font-bold tracking-tight">Find your car.</h1>
      <p class="text-sm text-zinc-500 mt-1">Clean data. Honest pricing. No distraction.</p>
    </section>

    <!-- Search -->
    <div class="mb-6">
      <SearchBar v-model="filters.search" />
    </div>

    <!-- Layout: sidebar + grid -->
    <div class="flex gap-8">
      <!-- Filters -->
      <div class="w-48 shrink-0 hidden md:block">
        <FilterPanel v-model="filters" />
      </div>

      <!-- Results -->
      <div class="flex-1">
        <div class="flex items-center justify-between mb-4">
          <p class="text-sm text-zinc-500">{{ resultCount }} vehicles</p>
        </div>

        <div v-if="results.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <CarCard v-for="car in results" :key="car.id" :car="car" />
        </div>

        <div v-else class="text-center py-16">
          <p class="text-zinc-400 text-sm">No vehicles match your criteria.</p>
          <button @click="filters.search = ''; filters.make = ''; filters.fuel = ''" class="mt-2 text-xs text-zinc-500 underline hover:text-zinc-700">
            Clear filters
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

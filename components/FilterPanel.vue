<script setup lang="ts">
import type { Filters } from '~/composables/useCars'

const filters = defineModel<Filters>({ required: true })
const { makes, fuels, priceRange } = useCars()

const sortOptions = [
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'year-desc', label: 'Newest first' },
  { value: 'mileage-asc', label: 'Lowest mileage' },
]

function reset() {
  filters.value = {
    search: '',
    make: '',
    fuel: '',
    minPrice: priceRange.value.min,
    maxPrice: priceRange.value.max,
    sortBy: 'price-asc'
  }
}
</script>

<template>
  <aside class="space-y-4">
    <!-- Make -->
    <div>
      <label class="block text-xs font-medium text-zinc-500 uppercase tracking-wide mb-1">Make</label>
      <select v-model="filters.make" class="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900">
        <option value="">All makes</option>
        <option v-for="m in makes" :key="m" :value="m">{{ m }}</option>
      </select>
    </div>

    <!-- Fuel -->
    <div>
      <label class="block text-xs font-medium text-zinc-500 uppercase tracking-wide mb-1">Fuel</label>
      <select v-model="filters.fuel" class="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900">
        <option value="">All fuels</option>
        <option v-for="f in fuels" :key="f" :value="f" class="capitalize">{{ f }}</option>
      </select>
    </div>

    <!-- Price Range -->
    <div>
      <label class="block text-xs font-medium text-zinc-500 uppercase tracking-wide mb-1">
        Max Price: £{{ filters.maxPrice.toLocaleString() }}
      </label>
      <input
        v-model.number="filters.maxPrice"
        type="range"
        :min="priceRange.min"
        :max="priceRange.max"
        :step="500"
        class="w-full accent-zinc-900"
      />
    </div>

    <!-- Sort -->
    <div>
      <label class="block text-xs font-medium text-zinc-500 uppercase tracking-wide mb-1">Sort</label>
      <select v-model="filters.sortBy" class="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900">
        <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
      </select>
    </div>

    <!-- Reset -->
    <button @click="reset" class="text-xs text-zinc-400 hover:text-zinc-600 underline transition">
      Reset filters
    </button>
  </aside>
</template>

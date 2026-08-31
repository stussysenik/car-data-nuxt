<script setup lang="ts">
import type { Filters } from '~/composables/useCars'

const filters = defineModel<Filters>({ required: true })
const { makes, fuels, priceRange } = useCars()

const sortOptions = [
  { value: 'price-asc', label: 'Price ↑' },
  { value: 'price-desc', label: 'Price ↓' },
  { value: 'year-desc', label: 'Newest' },
  { value: 'mileage-asc', label: 'Low miles' },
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
  <div class="flex flex-wrap items-end gap-4 py-3 px-4 bg-zinc-50 rounded-lg border border-zinc-200">
    <!-- Make -->
    <div class="min-w-[120px]">
      <label class="block text-[10px] font-medium text-zinc-400 uppercase tracking-wider mb-1">Make</label>
      <select v-model="filters.make" class="w-full px-2 py-1.5 bg-white border border-zinc-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900">
        <option value="">All</option>
        <option v-for="m in makes" :key="m" :value="m">{{ m }}</option>
      </select>
    </div>

    <!-- Fuel -->
    <div class="min-w-[110px]">
      <label class="block text-[10px] font-medium text-zinc-400 uppercase tracking-wider mb-1">Fuel</label>
      <select v-model="filters.fuel" class="w-full px-2 py-1.5 bg-white border border-zinc-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900">
        <option value="">All</option>
        <option v-for="f in fuels" :key="f" :value="f" class="capitalize">{{ f }}</option>
      </select>
    </div>

    <!-- Max Price -->
    <div class="min-w-[140px]">
      <label class="block text-[10px] font-medium text-zinc-400 uppercase tracking-wider mb-1">
        Max: £{{ filters.maxPrice.toLocaleString() }}
      </label>
      <input
        v-model.number="filters.maxPrice"
        type="range"
        :min="priceRange.min"
        :max="priceRange.max"
        :step="500"
        class="w-full accent-zinc-900 h-7"
      />
    </div>

    <!-- Sort -->
    <div class="min-w-[110px]">
      <label class="block text-[10px] font-medium text-zinc-400 uppercase tracking-wider mb-1">Sort</label>
      <select v-model="filters.sortBy" class="w-full px-2 py-1.5 bg-white border border-zinc-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900">
        <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
      </select>
    </div>

    <!-- Reset -->
    <div class="pb-0.5">
      <button @click="reset" class="text-xs text-zinc-400 hover:text-zinc-600 underline transition">
        Reset
      </button>
    </div>
  </div>
</template>

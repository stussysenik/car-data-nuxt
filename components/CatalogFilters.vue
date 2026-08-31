<script setup lang="ts">
import { computed } from 'vue'

const modelValue = defineModel<{
  q: string
  make: string
  fuel: string
  body: string
  transmission: string
  minPrice: number
  maxPrice: number
  minLongevity: number
  timeless: boolean
  sort: string
  page: number
}>({ required: true })

const props = defineProps<{
  facets: {
    makes: string[]
    fuels: string[]
    bodies: string[]
    transmissions: string[]
    priceMin: number
    priceMax: number
    longevityMin: number
    longevityMax: number
  } | null
}>()

const sortOptions = [
  { value: 'longevity_desc', label: 'Best longevity' },
  { value: 'price_asc', label: 'Price: low' },
  { value: 'price_desc', label: 'Price: high' },
  { value: 'year_desc', label: 'Newest' },
  { value: 'mileage_asc', label: 'Lowest km' },
]

const activeCount = computed(() => {
  let n = 0
  if (modelValue.value.make) n++
  if (modelValue.value.fuel) n++
  if (modelValue.value.body) n++
  if (modelValue.value.transmission) n++
  if (modelValue.value.timeless) n++
  if (modelValue.value.minLongevity > 0) n++
  return n
})

function clearAll() {
  modelValue.value.make = ''
  modelValue.value.fuel = ''
  modelValue.value.body = ''
  modelValue.value.transmission = ''
  modelValue.value.timeless = false
  modelValue.value.minLongevity = 0
  modelValue.value.q = ''
  modelValue.value.page = 1
}
</script>

<template>
  <div class="space-y-3">
    <!-- Search -->
    <div class="relative">
      <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
      </svg>
      <input
        v-model="modelValue.q"
        type="text"
        placeholder="Search make, model, note..."
        class="w-full pl-10 pr-4 py-2.5 bg-white border border-zinc-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-300 transition"
        @input="modelValue.page = 1"
      />
    </div>

    <!-- Filter chips row -->
    <div class="flex flex-wrap items-center gap-2">
      <!-- Make -->
      <select
        v-model="modelValue.make"
        class="px-3 py-1.5 bg-white border border-zinc-200 rounded-lg text-xs font-medium text-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
        @change="modelValue.page = 1"
      >
        <option value="">All makes</option>
        <option v-for="m in facets?.makes" :key="m" :value="m">{{ m }}</option>
      </select>

      <!-- Fuel -->
      <select
        v-model="modelValue.fuel"
        class="px-3 py-1.5 bg-white border border-zinc-200 rounded-lg text-xs font-medium text-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
        @change="modelValue.page = 1"
      >
        <option value="">All fuels</option>
        <option v-for="f in facets?.fuels" :key="f" :value="f" class="capitalize">{{ f }}</option>
      </select>

      <!-- Body -->
      <select
        v-model="modelValue.body"
        class="px-3 py-1.5 bg-white border border-zinc-200 rounded-lg text-xs font-medium text-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
        @change="modelValue.page = 1"
      >
        <option value="">All bodies</option>
        <option v-for="b in facets?.bodies" :key="b" :value="b">{{ b }}</option>
      </select>

      <!-- Transmission -->
      <select
        v-model="modelValue.transmission"
        class="px-3 py-1.5 bg-white border border-zinc-200 rounded-lg text-xs font-medium text-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
        @change="modelValue.page = 1"
      >
        <option value="">All transmissions</option>
        <option v-for="t in facets?.transmissions" :key="t" :value="t" class="capitalize">{{ t }}</option>
      </select>

      <!-- Sort -->
      <select
        v-model="modelValue.sort"
        class="px-3 py-1.5 bg-white border border-zinc-200 rounded-lg text-xs font-medium text-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 ml-auto"
        @change="modelValue.page = 1"
      >
        <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
      </select>

      <!-- Clear -->
      <button
        v-if="activeCount > 0"
        @click="clearAll"
        class="px-2 py-1.5 text-xs text-zinc-500 hover:text-zinc-700 underline"
      >
        Clear ({{ activeCount }})
      </button>
    </div>

    <!-- Longevity range slider -->
    <div class="flex items-center gap-3">
      <label class="text-[11px] font-medium text-zinc-400 uppercase tracking-wider whitespace-nowrap">Min longevity</label>
      <input
        v-model.number="modelValue.minLongevity"
        type="range"
        :min="facets?.longevityMin ?? 0"
        :max="facets?.longevityMax ?? 100"
        step="1"
        class="flex-1 accent-zinc-900 h-6"
        @input="modelValue.page = 1"
      />
      <span class="text-xs font-bold text-zinc-700 w-8 text-right">{{ modelValue.minLongevity || 'Any' }}</span>
    </div>
  </div>
</template>

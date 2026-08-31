<script setup lang="ts">
import type { Car } from '~/data/cars'

const props = defineProps<{
  leftCars: Car[]
  rightCars: Car[]
  leftPageNum: number
  rightPageNum: number
  isFirstSpread: boolean
}>()

const emit = defineEmits<{
  select: [id: string]
}>()
</script>

<template>
  <div class="book-spread flex w-full justify-center gap-0">
    <!-- Left page (odd-numbered) -->
    <div
      class="page-left w-[calc(50%-0.5px)] border-r border-zinc-200 bg-white pr-6 flex flex-col"
      :class="{ 'rounded-l-lg border-l border-zinc-200': isFirstSpread }"
    >
      <!-- Page number top -->
      <div class="flex items-center justify-between pt-2 pb-3 border-b border-zinc-100">
        <span class="text-[10px] font-mono text-zinc-300 uppercase tracking-widest">Page {{ leftPageNum }}</span>
        <span v-if="isFirstSpread" class="text-[10px] font-mono text-zinc-300 uppercase tracking-widest">car.data</span>
      </div>

      <!-- Content -->
      <div class="flex-1 py-4 space-y-4">
        <template v-if="leftCars.length">
          <div
            v-for="car in leftCars"
            :key="car.id"
            class="cursor-pointer group"
            @click="emit('select', car.id)"
          >
            <div class="flex gap-3 items-start">
              <!-- Thumbnail -->
              <div class="w-16 h-16 bg-zinc-100 rounded flex items-center justify-center shrink-0 group-hover:bg-zinc-200 transition-colors">
                <span class="text-xl text-zinc-300">🚗</span>
              </div>
              <!-- Info -->
              <div class="flex-1 min-w-0">
                <h3 class="text-sm font-medium text-zinc-900 group-hover:underline truncate">
                  {{ car.year }} {{ car.make }} {{ car.model }}
                </h3>
                <p class="text-base font-bold text-zinc-900 mt-0.5">
                  £{{ car.price.toLocaleString() }}
                </p>
                <div class="flex flex-wrap gap-x-3 gap-y-0.5 mt-1 text-[11px] text-zinc-400">
                  <span>{{ car.mileage.toLocaleString() }} mi</span>
                  <span class="capitalize">{{ car.fuel }}</span>
                  <span>{{ car.location }}</span>
                </div>
              </div>
            </div>
          </div>
        </template>
        <div v-else class="flex items-center justify-center h-full">
          <p class="text-xs text-zinc-300 italic">No more vehicles</p>
        </div>
      </div>

      <!-- Page number bottom -->
      <div class="pt-3 pb-2 border-t border-zinc-100">
        <span class="text-[10px] font-mono text-zinc-300">{{ leftPageNum }}</span>
      </div>
    </div>

    <!-- Spine / gutter -->
    <div class="w-[1px] bg-zinc-300 shrink-0 shadow-inner"></div>

    <!-- Right page (even-numbered) -->
    <div
      class="page-right w-[calc(50%-0.5px)] bg-white pl-6 flex flex-col"
      :class="{ 'rounded-r-lg border-r border-zinc-200': true }"
    >
      <!-- Page number top -->
      <div class="flex items-center justify-between pt-2 pb-3 border-b border-zinc-100">
        <span class="text-[10px] font-mono text-zinc-300 uppercase tracking-widest">Catalog</span>
        <span class="text-[10px] font-mono text-zinc-300 uppercase tracking-widest">Page {{ rightPageNum }}</span>
      </div>

      <!-- Content -->
      <div class="flex-1 py-4 space-y-4">
        <template v-if="rightCars.length">
          <div
            v-for="car in rightCars"
            :key="car.id"
            class="cursor-pointer group"
            @click="emit('select', car.id)"
          >
            <div class="flex gap-3 items-start">
              <!-- Thumbnail -->
              <div class="w-16 h-16 bg-zinc-100 rounded flex items-center justify-center shrink-0 group-hover:bg-zinc-200 transition-colors">
                <span class="text-xl text-zinc-300">🚗</span>
              </div>
              <!-- Info -->
              <div class="flex-1 min-w-0">
                <h3 class="text-sm font-medium text-zinc-900 group-hover:underline truncate">
                  {{ car.year }} {{ car.make }} {{ car.model }}
                </h3>
                <p class="text-base font-bold text-zinc-900 mt-0.5">
                  £{{ car.price.toLocaleString() }}
                </p>
                <div class="flex flex-wrap gap-x-3 gap-y-0.5 mt-1 text-[11px] text-zinc-400">
                  <span>{{ car.mileage.toLocaleString() }} mi</span>
                  <span class="capitalize">{{ car.fuel }}</span>
                  <span>{{ car.location }}</span>
                </div>
              </div>
            </div>
          </div>
        </template>
        <div v-else class="flex items-center justify-center h-full">
          <p class="text-xs text-zinc-300 italic">End of catalog</p>
        </div>
      </div>

      <!-- Page number bottom -->
      <div class="pt-3 pb-2 border-t border-zinc-100 text-right">
        <span class="text-[10px] font-mono text-zinc-300">{{ rightPageNum }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Car } from '~/composables/useCatalog'
import { formatCzk, formatKm, longevityColor, longevityBg, marketBadge } from '~/composables/useCatalog'

defineProps<{ car: Car }>()
defineEmits<{ click: [id: string] }>()
</script>

<template>
  <article
    class="group relative cursor-pointer rounded-2xl bg-white border border-zinc-100 overflow-hidden transition-all hover:shadow-lg hover:shadow-zinc-200/50 hover:-translate-y-0.5"
    @click="$emit('click', car.id)"
  >
    <!-- Image -->
    <div class="relative aspect-[16/10] bg-zinc-50 overflow-hidden">
      <img
        v-if="car.image_url"
        :src="car.image_url"
        :alt="`${car.make} ${car.model}`"
        class="w-full h-full object-cover transition-transform group-hover:scale-[1.02]"
        loading="lazy"
      />
      <div v-else class="w-full h-full flex items-center justify-center text-4xl text-zinc-200">
        {{ car.fuel === 'electric' ? '⚡' : '🚗' }}
      </div>

      <!-- Longevity badge -->
      <div class="absolute top-3 left-3 flex items-center gap-1.5">
        <span
          class="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold text-white shadow-sm"
          :class="longevityBg(car.longevity_score)"
        >
          {{ car.longevity_score }}
        </span>
        <span
          v-if="car.timeless"
          class="inline-flex px-2 py-1 rounded-full text-[10px] font-bold bg-zinc-900/80 text-white uppercase tracking-wider"
        >
          Timeless
        </span>
      </div>

      <!-- Market position -->
      <div v-if="car.market" class="absolute top-3 right-3">
        <span
          class="inline-flex px-2 py-1 rounded-full text-[10px] font-semibold"
          :class="marketBadge(car.market.price_vs_market_pct).color"
        >
          {{ marketBadge(car.market.price_vs_market_pct).label }}
        </span>
      </div>
    </div>

    <!-- Content -->
    <div class="p-4">
      <!-- Title + Price row -->
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <h3 class="font-semibold text-zinc-900 text-sm leading-tight truncate">
            {{ car.year }} {{ car.make }} {{ car.model }}
          </h3>
          <p v-if="car.trim" class="text-xs text-zinc-400 mt-0.5 truncate">{{ car.trim }}</p>
        </div>
        <div class="text-right shrink-0">
          <p class="font-bold text-zinc-900 text-sm leading-tight">{{ formatCzk(car.price_czk) }}</p>
        </div>
      </div>

      <!-- Specs strip — minimal -->
      <div class="flex items-center gap-3 mt-3 text-[11px] text-zinc-500">
        <span class="flex items-center gap-1">
          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          {{ formatKm(car.mileage_km) }}
        </span>
        <span class="capitalize">{{ car.fuel }}</span>
        <span class="capitalize">{{ car.transmission }}</span>
        <span v-if="car.exterior_color" class="text-zinc-400">{{ car.exterior_color }}</span>
      </div>

      <!-- Repair cost hint — only if notable -->
      <div v-if="car.avg_annual_repair_czk > 0" class="mt-2.5 pt-2.5 border-t border-zinc-50">
        <div class="flex items-center justify-between text-[11px]">
          <span class="text-zinc-400">Est. annual repairs</span>
          <span class="font-medium" :class="car.avg_annual_repair_czk <= 10000 ? 'text-emerald-600' : car.avg_annual_repair_czk <= 15000 ? 'text-yellow-600' : 'text-orange-600'">
            ~{{ formatCzk(car.avg_annual_repair_czk) }}/yr
          </span>
        </div>
      </div>
    </div>
  </article>
</template>

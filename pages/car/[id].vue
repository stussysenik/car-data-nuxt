<script setup lang="ts">
import { formatCzk, formatKm, longevityColor, longevityBg, marketBadge } from '~/composables/useCatalog'

const route = useRoute()

const { data: car } = await useFetch(`/api/cars/${route.params.id}`)

if (!car.value) {
  throw createError({ statusCode: 404, message: 'Vehicle not found' })
}

const c = car.value
</script>

<template>
  <div class="min-h-screen bg-zinc-50" v-if="c">
    <!-- Header -->
    <header class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-14">
          <NuxtLink to="/" class="flex items-center gap-2">
            <span class="text-lg font-bold tracking-tight text-zinc-900">car<span class="text-zinc-400">.data</span></span>
          </NuxtLink>
          <NuxtLink to="/" class="text-xs text-zinc-500 hover:text-zinc-700 transition">← Back to catalog</NuxtLink>
        </div>
      </div>
    </header>

    <main class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid lg:grid-cols-5 gap-8">
        <!-- Image -->
        <div class="lg:col-span-3">
          <div class="aspect-[16/10] bg-zinc-100 rounded-2xl overflow-hidden">
            <img
              v-if="c.image_url"
              :src="c.image_url"
              :alt="`${c.make} ${c.model}`"
              class="w-full h-full object-cover"
            />
            <div v-else class="w-full h-full flex items-center justify-center text-6xl text-zinc-200">
              {{ c.fuel === 'electric' ? '⚡' : '🚗' }}
            </div>
          </div>
        </div>

        <!-- Key info -->
        <div class="lg:col-span-2 space-y-5">
          <!-- Title -->
          <div>
            <h1 class="text-2xl font-bold text-zinc-900 tracking-tight">
              {{ c.year }} {{ c.make }} {{ c.model }}
            </h1>
            <p v-if="c.trim" class="text-sm text-zinc-500 mt-0.5">{{ c.trim }}</p>
          </div>

          <!-- Price + longevity -->
          <div class="flex items-end justify-between">
            <div>
              <p class="text-3xl font-bold text-zinc-900">{{ formatCzk(c.price_czk) }}</p>
              <p v-if="c.market" class="text-xs mt-1">
                <span :class="marketBadge(c.market.price_vs_market_pct).color" class="px-2 py-0.5 rounded-full font-medium">
                  {{ marketBadge(c.market.price_vs_market_pct).label }}
                </span>
              </p>
            </div>
            <div class="text-right">
              <span class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-sm font-bold text-white" :class="longevityBg(c.longevity_score)">
                {{ c.longevity_score }}<span class="text-[10px] font-normal opacity-80">/100</span>
              </span>
              <p class="text-[10px] text-zinc-400 mt-1 uppercase tracking-wider">Longevity</p>
            </div>
          </div>

          <!-- Specs grid -->
          <dl class="grid grid-cols-2 gap-3">
            <div class="bg-white rounded-xl p-3 border border-zinc-100">
              <dt class="text-[10px] text-zinc-400 uppercase tracking-wider">Mileage</dt>
              <dd class="text-sm font-semibold text-zinc-800 mt-0.5">{{ formatKm(c.mileage_km) }}</dd>
            </div>
            <div class="bg-white rounded-xl p-3 border border-zinc-100">
              <dt class="text-[10px] text-zinc-400 uppercase tracking-wider">Fuel</dt>
              <dd class="text-sm font-semibold text-zinc-800 mt-0.5 capitalize">{{ c.fuel }}</dd>
            </div>
            <div class="bg-white rounded-xl p-3 border border-zinc-100">
              <dt class="text-[10px] text-zinc-400 uppercase tracking-wider">Transmission</dt>
              <dd class="text-sm font-semibold text-zinc-800 mt-0.5 capitalize">{{ c.transmission }}</dd>
            </div>
            <div class="bg-white rounded-xl p-3 border border-zinc-100">
              <dt class="text-[10px] text-zinc-400 uppercase tracking-wider">Color</dt>
              <dd class="text-sm font-semibold text-zinc-800 mt-0.5">{{ c.exterior_color ?? '—' }}</dd>
            </div>
            <div class="bg-white rounded-xl p-3 border border-zinc-100">
              <dt class="text-[10px] text-zinc-400 uppercase tracking-wider">Body</dt>
              <dd class="text-sm font-semibold text-zinc-800 mt-0.5">{{ c.body_type ?? '—' }}</dd>
            </div>
            <div class="bg-white rounded-xl p-3 border border-zinc-100">
              <dt class="text-[10px] text-zinc-400 uppercase tracking-wider">Annual repair</dt>
              <dd class="text-sm font-semibold mt-0.5" :class="c.avg_annual_repair_czk <= 10000 ? 'text-emerald-600' : c.avg_annual_repair_czk <= 15000 ? 'text-yellow-600' : 'text-orange-600'">
                ~{{ formatCzk(c.avg_annual_repair_czk) }}
              </dd>
            </div>
          </dl>

          <!-- Timeless note -->
          <div v-if="c.timeless_note" class="bg-zinc-900 text-white rounded-xl p-4">
            <p class="text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Why this lasts</p>
            <p class="text-sm leading-relaxed">{{ c.timeless_note }}</p>
          </div>
        </div>
      </div>

      <!-- Repairs section -->
      <section v-if="c.repairs.length" class="mt-10">
        <h2 class="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-4">Known repair items</h2>
        <div class="bg-white rounded-2xl border border-zinc-100 overflow-hidden">
          <div
            v-for="(repair, i) in c.repairs"
            :key="repair.part"
            class="flex items-center justify-between px-4 py-3 text-sm"
            :class="i > 0 ? 'border-t border-zinc-50' : ''"
          >
            <div class="flex items-center gap-3 min-w-0">
              <span class="text-[10px] font-mono text-zinc-400 w-16 shrink-0">{{ formatKm(repair.trigger_km) }}</span>
              <span class="font-medium text-zinc-800 truncate">{{ repair.part }}</span>
            </div>
            <div class="flex items-center gap-3 shrink-0">
              <span class="text-[10px] text-zinc-400 capitalize">{{ repair.category }}</span>
              <span class="font-semibold text-zinc-900">{{ formatCzk(repair.cost_czk) }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Market context -->
      <section v-if="c.market" class="mt-10">
        <h2 class="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-4">Market context</h2>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="bg-white rounded-xl p-4 border border-zinc-100">
            <p class="text-[10px] text-zinc-400 uppercase tracking-wider">Avg market</p>
            <p class="text-lg font-bold text-zinc-900 mt-1">{{ formatCzk(c.market.avg_price_czk) }}</p>
          </div>
          <div class="bg-white rounded-xl p-4 border border-zinc-100">
            <p class="text-[10px] text-zinc-400 uppercase tracking-wider">Range</p>
            <p class="text-lg font-bold text-zinc-900 mt-1">{{ formatCzk(c.market.min_price_czk) }} – {{ formatCzk(c.market.max_price_czk) }}</p>
          </div>
          <div class="bg-white rounded-xl p-4 border border-zinc-100">
            <p class="text-[10px] text-zinc-400 uppercase tracking-wider">Listings</p>
            <p class="text-lg font-bold text-zinc-900 mt-1">{{ c.market.total_listings }}</p>
          </div>
          <div class="bg-white rounded-xl p-4 border border-zinc-100">
            <p class="text-[10px] text-zinc-400 uppercase tracking-wider">This listing</p>
            <p class="text-lg font-bold mt-1" :class="c.market.price_vs_market_pct <= 0 ? 'text-emerald-600' : 'text-orange-600'">
              {{ c.market.price_vs_market_pct > 0 ? '+' : '' }}{{ c.market.price_vs_market_pct }}%
            </p>
          </div>
        </div>
      </section>

      <!-- Source -->
      <div v-if="c.source_url" class="mt-8 text-center">
        <a :href="c.source_url" target="_blank" rel="noopener" class="text-xs text-zinc-400 hover:text-zinc-600 underline">
          View original listing →
        </a>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
const { data: stats } = await useFetch('/api/stats')
const { data: facets } = await useFetch('/api/facets')
</script>

<template>
  <div class="min-h-screen bg-zinc-50">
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

    <main class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 class="text-2xl font-bold text-zinc-900 tracking-tight">Database</h1>
      <p class="text-sm text-zinc-500 mt-1">Pre-computed JSON · 208 vehicles with repair intelligence</p>

      <!-- Stats grid -->
      <div v-if="stats" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-8">
        <div class="bg-white rounded-xl p-4 border border-zinc-100">
          <p class="text-[10px] text-zinc-400 uppercase tracking-wider">Vehicles</p>
          <p class="text-2xl font-bold text-zinc-900 mt-1">{{ stats.total_cars }}</p>
        </div>
        <div class="bg-white rounded-xl p-4 border border-zinc-100">
          <p class="text-[10px] text-zinc-400 uppercase tracking-wider">Makes</p>
          <p class="text-2xl font-bold text-zinc-900 mt-1">{{ stats.total_makes }}</p>
        </div>
        <div class="bg-white rounded-xl p-4 border border-zinc-100">
          <p class="text-[10px] text-zinc-400 uppercase tracking-wider">Repair items</p>
          <p class="text-2xl font-bold text-zinc-900 mt-1">{{ stats.total_repairs }}</p>
        </div>
        <div class="bg-white rounded-xl p-4 border border-zinc-100">
          <p class="text-[10px] text-zinc-400 uppercase tracking-wider">Avg longevity</p>
          <p class="text-2xl font-bold text-zinc-900 mt-1">{{ stats.avg_longevity }}</p>
        </div>
        <div class="bg-white rounded-xl p-4 border border-zinc-100">
          <p class="text-[10px] text-zinc-400 uppercase tracking-wider">Avg price</p>
          <p class="text-2xl font-bold text-zinc-900 mt-1">{{ Math.round(stats.avg_price_czk / 1000) }}K</p>
        </div>
        <div class="bg-white rounded-xl p-4 border border-zinc-100">
          <p class="text-[10px] text-zinc-400 uppercase tracking-wider">Avg repair/yr</p>
          <p class="text-2xl font-bold text-zinc-900 mt-1">{{ Math.round(stats.avg_annual_repair_czk / 1000) }}K</p>
        </div>
      </div>

      <!-- Architecture -->
      <div class="mt-10 bg-white rounded-2xl border border-zinc-100 p-6">
        <h2 class="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-4">Architecture</h2>
        <div class="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span class="px-3 py-1.5 bg-zinc-100 rounded-lg text-zinc-700">cars.json</span>
          <span class="text-zinc-300">→</span>
          <span class="px-3 py-1.5 bg-amber-50 text-amber-700 rounded-lg">enrich script</span>
          <span class="text-zinc-300">→</span>
          <span class="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg">cars.enriched.json</span>
          <span class="text-zinc-300">→</span>
          <span class="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg">Nuxt Server API</span>
          <span class="text-zinc-300">→</span>
          <span class="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg">Visual Catalog</span>
        </div>
        <div class="mt-4 grid sm:grid-cols-2 gap-4 text-xs text-zinc-500">
          <div>
            <p class="font-semibold text-zinc-700 mb-1">Pre-computed data pipeline</p>
            <ul class="space-y-0.5">
              <li>• Enriched at build time (market stats, repairs)</li>
              <li>• Deterministic CRC32-based market variance</li>
              <li>• Single JSON file, no runtime DB needed</li>
              <li>• Instant cold start on Vercel</li>
            </ul>
          </div>
          <div>
            <p class="font-semibold text-zinc-700 mb-1">Data pipeline</p>
            <ul class="space-y-0.5">
              <li>• 208 real vehicles with repair data</li>
              <li>• Longevity scores (model-derived)</li>
              <li>• Common failures with cost estimates</li>
              <li>• Market position vs. benchmark</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Facets -->
      <div v-if="facets" class="mt-6 grid sm:grid-cols-2 gap-4">
        <div class="bg-white rounded-xl border border-zinc-100 p-4">
          <p class="text-[10px] text-zinc-400 uppercase tracking-wider mb-2">Makes ({{ facets.makes.length }})</p>
          <div class="flex flex-wrap gap-1.5">
            <span v-for="m in facets.makes" :key="m" class="px-2 py-0.5 bg-zinc-50 rounded text-[11px] text-zinc-600">{{ m }}</span>
          </div>
        </div>
        <div class="bg-white rounded-xl border border-zinc-100 p-4">
          <p class="text-[10px] text-zinc-400 uppercase tracking-wider mb-2">Body types</p>
          <div class="flex flex-wrap gap-1.5">
            <span v-for="b in facets.bodies" :key="b" class="px-2 py-0.5 bg-zinc-50 rounded text-[11px] text-zinc-600">{{ b }}</span>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { getById } = useCars()

const car = computed(() => getById(route.params.id as string))

if (!car.value) {
  throw createError({ statusCode: 404, message: 'Vehicle not found' })
}

const formatPrice = (p: number) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(p)
const formatMiles = (m: number) => new Intl.NumberFormat('en-GB').format(m) + ' miles'
const formatDate = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
</script>

<template>
  <div class="max-w-4xl mx-auto px-6 py-8" v-if="car">
    <!-- Back link -->
    <NuxtLink to="/" class="text-xs text-zinc-400 hover:text-zinc-600 underline mb-6 inline-block font-mono">
      ← Back to catalog
    </NuxtLink>

    <div class="grid md:grid-cols-2 gap-8">
      <!-- Image area -->
      <div class="aspect-[4/3] bg-zinc-100 rounded-lg flex items-center justify-center border border-zinc-200">
        <span class="text-6xl text-zinc-200">🚗</span>
      </div>

      <!-- Details -->
      <div>
        <h1 class="text-2xl font-bold tracking-tight">
          {{ car.year }} {{ car.make }} {{ car.model }}
        </h1>
        <p class="text-3xl font-bold mt-2">{{ formatPrice(car.price) }}</p>

        <!-- Spec grid -->
        <dl class="mt-6 grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
          <div>
            <dt class="text-zinc-400 text-xs uppercase tracking-wide">Mileage</dt>
            <dd class="font-medium mt-0.5">{{ formatMiles(car.mileage) }}</dd>
          </div>
          <div>
            <dt class="text-zinc-400 text-xs uppercase tracking-wide">Fuel</dt>
            <dd class="font-medium mt-0.5 capitalize">{{ car.fuel }}</dd>
          </div>
          <div>
            <dt class="text-zinc-400 text-xs uppercase tracking-wide">Transmission</dt>
            <dd class="font-medium mt-0.5 capitalize">{{ car.transmission }}</dd>
          </div>
          <div>
            <dt class="text-zinc-400 text-xs uppercase tracking-wide">Color</dt>
            <dd class="font-medium mt-0.5">{{ car.color }}</dd>
          </div>
          <div>
            <dt class="text-zinc-400 text-xs uppercase tracking-wide">Location</dt>
            <dd class="font-medium mt-0.5">{{ car.location }}</dd>
          </div>
          <div>
            <dt class="text-zinc-400 text-xs uppercase tracking-wide">Listed</dt>
            <dd class="font-medium mt-0.5">{{ formatDate(car.listed) }}</dd>
          </div>
        </dl>

        <!-- CTA -->
        <div class="mt-8 flex gap-3">
          <button class="px-6 py-2.5 bg-zinc-900 text-white text-sm font-medium rounded-lg hover:bg-zinc-800 transition">
            Contact seller
          </button>
          <button class="px-6 py-2.5 border border-zinc-200 text-sm font-medium rounded-lg hover:border-zinc-900 transition">
            Save listing
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

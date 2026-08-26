<script setup lang="ts">
import type { Car } from '~/data/cars'

defineProps<{ car: Car }>()

const formatPrice = (p: number) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(p)
const formatMiles = (m: number) => new Intl.NumberFormat('en-GB').format(m) + ' mi'
</script>

<template>
  <NuxtLink :to="`/car/${car.id}`" class="group block">
    <article class="border border-zinc-200 rounded-lg p-4 hover:border-zinc-900 transition-colors">
      <!-- Placeholder image area -->
      <div class="aspect-[4/3] bg-zinc-100 rounded mb-3 flex items-center justify-center">
        <span class="text-3xl text-zinc-300">🚗</span>
      </div>

      <!-- Title -->
      <h3 class="font-medium text-zinc-900 group-hover:underline">
        {{ car.year }} {{ car.make }} {{ car.model }}
      </h3>

      <!-- Price -->
      <p class="text-lg font-semibold text-zinc-900 mt-1">{{ formatPrice(car.price) }}</p>

      <!-- Meta -->
      <div class="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-zinc-500">
        <span>{{ formatMiles(car.mileage) }}</span>
        <span class="capitalize">{{ car.fuel }}</span>
        <span class="capitalize">{{ car.transmission }}</span>
        <span>{{ car.location }}</span>
      </div>
    </article>
  </NuxtLink>
</template>

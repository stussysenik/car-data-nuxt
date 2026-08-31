<script setup lang="ts">
defineProps<{
  currentPage: number
  totalPages: number
}>()

const emit = defineEmits<{
  prev: []
  next: []
}>()
</script>

<template>
  <div class="flex items-center justify-center gap-6 mt-8">
    <!-- Previous (flip left) -->
    <button
      :disabled="currentPage <= 1"
      @click="emit('prev')"
      class="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all"
      :class="currentPage <= 1
        ? 'text-zinc-300 cursor-not-allowed'
        : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 active:scale-95'"
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
      </svg>
      <span>Previous</span>
      <span class="text-xs text-zinc-400 font-mono ml-1">
        {{ currentPage > 1 ? (currentPage - 1) * 2 - 1 : '' }}{{ currentPage > 1 ? '–' : '' }}{{ currentPage > 1 ? (currentPage - 1) * 2 : '' }}
      </span>
    </button>

    <!-- Spread indicator -->
    <div class="flex items-center gap-1.5">
      <span class="text-xs font-mono text-zinc-400">
        Spread
      </span>
      <span class="text-sm font-bold text-zinc-900 font-mono">
        {{ currentPage }}
      </span>
      <span class="text-xs text-zinc-400">
        of {{ totalPages }}
      </span>
    </div>

    <!-- Next (flip right) -->
    <button
      :disabled="currentPage >= totalPages"
      @click="emit('next')"
      class="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all"
      :class="currentPage >= totalPages
        ? 'text-zinc-300 cursor-not-allowed'
        : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 active:scale-95'"
    >
      <span class="text-xs text-zinc-400 font-mono mr-1">
        {{ currentPage < totalPages ? (currentPage) * 2 + 1 : '' }}{{ currentPage < totalPages ? '–' : '' }}{{ currentPage < totalPages ? (currentPage) * 2 + 2 : '' }}
      </span>
      <span>Next</span>
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
      </svg>
    </button>
  </div>
</template>

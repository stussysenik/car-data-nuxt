<template>
  <div class="min-h-screen flex flex-col">
    <header class="border-b border-zinc-200 px-6 py-4">
      <div class="max-w-4xl mx-auto flex items-center justify-between">
        <NuxtLink to="/" class="text-lg font-bold tracking-tight">
          <span class="text-zinc-900">car</span><span class="text-zinc-400">.data</span>
        </NuxtLink>
        <nav class="flex items-center gap-4 text-sm text-zinc-500">
          <NuxtLink to="/" class="hover:text-zinc-900 transition">Catalog</NuxtLink>
          <span class="text-xs text-zinc-300">·</span>
          <span class="text-zinc-400 text-xs font-mono">odd ← left</span>
        </nav>
      </div>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="border-t border-zinc-200 px-6 py-4">
      <div class="max-w-4xl mx-auto flex items-center justify-between text-xs text-zinc-400">
        <span>car.data — Essentialist vehicle catalog</span>
        <span class="font-mono text-zinc-300">No noise, just data</span>
      </div>
    </footer>
  </div>
</template>

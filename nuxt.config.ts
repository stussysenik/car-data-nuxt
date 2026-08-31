export default defineNuxtConfig({
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  app: {
    head: {
      title: 'car.data — Vehicle Intelligence',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Real vehicle data. Longevity scores. Repair costs. Market position. No noise.' }
      ]
    }
  },
  nitro: {
    externals: {
      inline: ['better-sqlite3']
    }
  },
  vite: {
    optimizeDeps: {
      exclude: ['better-sqlite3']
    }
  }
})

export default defineNuxtConfig({
  compatibilityDate: '2026-10-05',
  devtools: { enabled: true },
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css'],
  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: true,
    },
  },
  app: {
    head: {
      title: 'Loved Like Louis',
      meta: [
        {
          name: 'description',
          content: 'Stories, moments, and updates from Loved Like Louis.',
        },
      ],
    },
  },
})

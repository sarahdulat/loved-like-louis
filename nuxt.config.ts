export default defineNuxtConfig({
  compatibilityDate: '2026-10-05',
  devtools: { enabled: true },
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      nominationEndpoint: 'https://formspree.io/f/maeoznzl',
    },
  },
  routeRules: {
    '/nominate/success': { prerender: true },
  },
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

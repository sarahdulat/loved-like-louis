const siteBase = (process.env.NUXT_APP_BASE_URL || '/').replace(/\/$/, '')

export default defineNuxtConfig({
  compatibilityDate: '2026-10-05',
  devtools: { enabled: true },
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      causeSubmissionEndpoint: 'https://formspree.io/f/maeoznzl',
      siteOrigin: '',
    },
  },
  routeRules: {
    '/submit-a-cause/success': { prerender: true },
    '/nominate': { prerender: true, redirect: { to: siteBase + '/submit-a-cause/', statusCode: 301 } },
    '/nominate/success': { prerender: true, redirect: { to: siteBase + '/submit-a-cause/success/', statusCode: 301 } },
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
          content: 'Grassroots causes and community updates from Loved Like Louis.',
        },
      ],
    },
  },
})

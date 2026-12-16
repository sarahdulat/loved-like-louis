import { copyFile } from 'node:fs/promises'
import { join } from 'node:path'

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
    '/404': { prerender: true, noScripts: true },
    '/updates': { prerender: true },
    '/submit-a-cause/success': { prerender: true },
    '/nominate': { prerender: true, redirect: { to: siteBase + '/submit-a-cause/', statusCode: 301 } },
    '/nominate/success': { prerender: true, redirect: { to: siteBase + '/submit-a-cause/success/', statusCode: 301 } },
  },
  hooks: {
    'content:file:afterParse'({ collection, content }) {
      // Older cause files may still supply a plain contactEmail in front matter.
      if (collection.name !== 'causes') return
      const meta = content.meta as Record<string, unknown>
      if (typeof meta.contactEmail !== 'string') return
      content.encodedContactEmail = Buffer.from(meta.contactEmail, 'utf8').toString('base64')
      delete meta.contactEmail
    },
    'nitro:init'(nitro) {
      nitro.hooks.hook('prerender:done', async ({ prerenderedRoutes }) => {
        const page = prerenderedRoutes.find(({ route }) => route === '/404')
        if (!page?.fileName) return

        // Nuxt prerenders /404.html as a client-only shell by default.
        const output = nitro.options.output.publicDir
        await copyFile(join(output, page.fileName), join(output, '404.html'))
      })
    },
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
      htmlAttrs: { lang: 'en' },
      meta: [
        {
          name: 'description',
          content: 'Grassroots causes and community updates from Loved Like Louis.',
        },
      ],
    },
  },
})

import { copyFile, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const siteBase = (process.env.NUXT_APP_BASE_URL || '/').replace(/\/$/, '')

const siteOrigin = process.env.NUXT_PUBLIC_SITE_ORIGIN || 'https://lovedlikelouis.org'
const siteURL = new URL(siteBase + '/', siteOrigin)

export default defineNuxtConfig({
  compatibilityDate: '2026-10-05',
  devtools: { enabled: true },
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      causeSubmissionEndpoint: 'https://formspree.io/f/maeoznzl',
      siteOrigin,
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
        const output = nitro.options.output.publicDir
        // Nuxt prerenders /404.html as a client-only shell by default.
        if (page?.fileName) await copyFile(join(output, page.fileName), join(output, '404.html'))

        // Only include canonical pages actually generated for this deployment.
        const urls = new Set<string>()
        for (const { fileName } of prerenderedRoutes) {
          if (!fileName?.endsWith('index.html')) continue
          const html = await readFile(join(output, fileName), 'utf8')
          if (html.includes('name="robots" content="noindex"')) continue
          const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
          if (canonical?.startsWith(siteURL.href)) urls.add(canonical)
        }
        if (!urls.has(siteURL.href)) throw new Error('Missing homepage canonical in sitemap')
        const sitemap = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...[...urls].sort().map(url => '  <url><loc>' + url + '</loc></url>'),
          '</urlset>',
          '',
        ].join('\n')
        await writeFile(join(output, 'sitemap.xml'), sitemap)
        await writeFile(join(output, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: ' + siteURL.href + 'sitemap.xml\n')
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

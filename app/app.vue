<template>
  <NuxtPage />
  <AnalyticsConsent />
</template>

<script setup lang="ts">
const route = useRoute()
const config = useRuntimeConfig()
const siteURL = new URL(config.app.baseURL, config.public.siteOrigin)

if (import.meta.client) {
  const router = useRouter()
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
  const nuxtApp = useNuxtApp()
  let showCauseHero = false

  const removeHook = router.afterEach((to, from, failure) => {
    if (failure) return
    const smooth = to.hash === '#volunteer' && motion.matches
    showCauseHero = smooth && from.path === '/' && from.matched.length > 0
    Object.assign(router.options, { scrollBehaviorType: smooth ? 'smooth' : 'auto' })
  })

  // Paint the new page from the top before Nuxt starts its native anchor scroll.
  const removePageHook = nuxtApp.hook('page:finish', async () => {
    if (!showCauseHero) return
    showCauseHero = false
    window.scrollTo({ top: 0, behavior: 'instant' })
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()))
  })
  onUnmounted(removeHook)
  onUnmounted(removePageHook)
}

useHead(() => {
  const path = route.path.replace(/\/$/, '')
  const indexable = path !== '/404' && path !== '/submit-a-cause/success'
  return {
    link: [
      { rel: 'icon', type: 'image/png', sizes: '194x194', href: config.app.baseURL + 'favicon.png' },
      ...(indexable ? [{ rel: 'canonical' as const, href: new URL('.' + path + '/', siteURL).href }] : []),
    ],
  }
})
</script>

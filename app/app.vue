<template>
  <NuxtPage />
</template>

<script setup lang="ts">
const route = useRoute()
const config = useRuntimeConfig()
const siteURL = new URL(config.app.baseURL, config.public.siteOrigin)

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

<template>
  <NuxtPage />
</template>

<script lang="ts">
export default defineNuxtComponent({
  head(nuxtApp) {
    return {
      link: [{ rel: 'icon', type: 'image/png', sizes: '194x194', href: nuxtApp.$config.app.baseURL + 'favicon.png' }],
    }
  },
})
</script>

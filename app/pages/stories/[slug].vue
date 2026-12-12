<template>
  <div />
</template>

<script setup lang="ts">
definePageMeta({
  middleware(to) {
    return navigateTo({
      path: '/causes/' + encodeURIComponent(String(to.params.slug)),
      query: to.query,
      hash: to.hash,
    }, { redirectCode: 301 })
  },
})
</script>

<template>
  <NuxtLink :href="href" :target="external ? '_blank' : target" :rel="linkRel">
    <slot />
  </NuxtLink>
</template>

<script setup lang="ts">
const props = defineProps<{ href: string; target?: string; rel?: string }>()
const site = new URL(useRuntimeConfig().public.siteOrigin || useRequestURL().origin)
const external = computed(() => {
  if (!URL.canParse(props.href, site)) return false
  const url = new URL(props.href, site)
  return ['http:', 'https:'].includes(url.protocol) && url.origin !== site.origin
})
const linkRel = computed(() => external.value
  ? [props.rel, 'noopener', 'noreferrer'].filter(Boolean).join(' ')
  : props.rel)
</script>

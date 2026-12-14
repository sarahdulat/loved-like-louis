<template>
  <SiteErrorPage :not-found="error.statusCode === 404" />
</template>

<script lang="ts">
import type { NuxtError } from '#app'
import type { PropType } from 'vue'

export default defineComponent({
  props: {
    error: { type: Object as PropType<NuxtError>, required: true },
  },
})
</script>

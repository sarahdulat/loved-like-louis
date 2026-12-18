<template>
  <p class="editorial-label sun-dot">
    {{ cause.headline ? cause.title : cause.initiativeName || cause.title }}
    <span v-if="cause.location" class="location"><span aria-hidden="true">/</span> {{ cause.location }}</span>
  </p>
</template>

<script setup lang="ts">
import type { FeaturedCauseData } from './FeaturedCause.vue'

defineProps<{ cause: FeaturedCauseData }>()
</script>

<style scoped>
.location { display: inline-block; }
.location span { margin-inline: var(--space-2); }
</style>

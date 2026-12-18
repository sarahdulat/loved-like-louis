<template>
  <div class="actions">
    <a v-if="cause.donationUrl" class="primary-action donate" :href="cause.donationUrl" target="_blank" rel="noopener noreferrer">
      Donate
      <img class="external-icon" :src="iconBase + 'external.svg'" alt="">
    </a>
    <ShareLinks v-if="cause.path" :path="cause.path" :title="cause.title">
      <RisingActionLabel>Share <img :src="iconBase + 'share.svg'" alt=""></RisingActionLabel>
    </ShareLinks>
    <NuxtLink v-if="cause.path && (cause.volunteerRoles?.length || cause.volunteerUrl)" class="primary-action volunteer"
      :to="{ path: cause.path, hash: '#volunteer' }">
      <RisingActionLabel>Volunteer <span aria-hidden="true">{{ detail ? '↓' : '→' }}</span></RisingActionLabel>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import RisingActionLabel from './RisingActionLabel.vue'
import type { FeaturedCauseData } from './FeaturedCause.vue'

defineProps<{ cause: FeaturedCauseData; detail?: boolean }>()
const iconBase = useRuntimeConfig().app.baseURL + 'images/featured-cause/'
</script>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  container-type: inline-size;
}
.volunteer, .actions :deep(.share-trigger) {
  position: relative;
  min-width: 7.75rem;
  justify-content: center;
  padding-inline: var(--space-3);
  color: inherit;
  background: transparent;
  box-shadow: inset 0 0 0 var(--action-stroke) var(--button-outline);
  text-decoration: none;
}
.volunteer { --button-outline: var(--coral); }
.volunteer::before { content: none; }
.actions :deep(.share-trigger) {
  --button-outline: var(--blue);
}
.volunteer:is(:hover, :focus-visible),
.actions :deep(.share-trigger:is(:hover, :focus-visible, [aria-expanded="true"])) {
  --rise-center: 120%;
}
.donate { min-width: 9rem; }
@container (max-width: 25.5rem) {
  .donate { min-width: 7.5rem; }
  .volunteer, .actions :deep(.share-trigger) { min-width: 6.75rem; }
  .primary-action, .actions :deep(.share-trigger) {
    padding-inline: var(--space-1);
    gap: var(--space-1);
  }
}
@container (max-width: 22rem) {
  .donate { min-width: clamp(6rem, calc(36cqw - 0.5rem), 7rem); }
  .volunteer, .actions :deep(.share-trigger) {
    min-width: clamp(5.5rem, calc(32cqw - 0.25rem - 1px), 6.25rem);
    padding-inline: 0.125rem;
  }
}
/* Keep type equal across layouts while button widths adapt to each column. */
@media (max-width: 24rem), (650px < width <= 50rem) {
  .primary-action, .actions :deep(.share-trigger) {
    font-size: var(--text-small);
  }
}
.actions img { width: 1.125rem; height: auto; }
</style>

<template>
  <section class="spotlight editorial-band--ink" aria-labelledby="cause-heading">
    <div class="site-width">
      <CauseIdentity :cause="cause" />
      <h2 id="cause-heading" class="cause-title" :class="{ 'has-headline': cause.headline }">{{ cause.headline || cause.title }}</h2>
      <div class="layout" :class="{ illustrated: imageURL }">
        <CausePhoto v-if="imageURL" class="school-photo" :src="imageURL" :alt="cause.imageAlt || ''" :sun="cause.risingSun" />
        <div class="details">
          <p class="editorial-label">Cause in focus</p>
          <p class="cause-summary">{{ cause.description }}</p>
          <div v-if="cause.fundraisingFocus" class="group">
            <h3 class="editorial-label">What donations help provide</h3>
            <p class="cause-fundraising">{{ cause.fundraisingFocus }}</p>
          </div>
          <CauseActions v-if="cause.donationUrl || cause.path" :cause="cause" />
          <NuxtLink v-if="cause.path" class="editorial-link learn" :to="cause.path" :aria-label="'Learn more about ' + cause.title">
            View cause →
          </NuxtLink>
        </div>
      </div>
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
import CauseIdentity from './CauseIdentity.vue'
import CauseActions from './CauseActions.vue'
import type { FeaturedCauseData } from './FeaturedCause.vue'

const props = defineProps<{ cause: FeaturedCauseData }>()
const baseURL = useRuntimeConfig().app.baseURL
const imageURL = computed(() => {
  const { image } = props.cause
  return image?.startsWith('/') && !image.startsWith('//') ? baseURL + image.slice(1) : image
})
</script>

<style scoped>
.spotlight {
  padding-block: var(--space-5) var(--space-6);
}
.cause-title { margin-bottom: var(--space-5); }
.layout {
  display: grid;
  gap: clamp(1.25rem, 3.5vw, 3rem);
}
.illustrated { grid-template-columns: minmax(0, 1.22fr) minmax(24rem, 1fr); }
.school-photo { min-height: 100%; }
.group {
  margin-top: var(--space-3);
  border-top: 1px solid color-mix(in srgb, var(--cream) 45%, transparent);
  padding-top: var(--space-3);
}
.actions {
  margin-top: var(--space-4);
}
.actions :deep(.share-trigger > img) { filter: brightness(0) invert(1); }

.learn { margin-top: var(--space-2); }
@media (max-width: 780px) {
  .illustrated { grid-template-columns: minmax(0, 1fr); }
  .school-photo { min-height: 0; aspect-ratio: 16 / 9; width: 100%; }
}
</style>

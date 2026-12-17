<template>
  <ol class="updates-list" role="list">
    <li v-for="update in updates" :id="embedded ? updateAnchor(update.path) : undefined" :key="update.path"
      class="update-row" :class="{ 'with-image': update.image }">
      <time class="editorial-label sun-dot" :datetime="update.date">{{ formatUpdateDate(update.date) }}</time>
      <div class="update-copy">
        <component :is="headingTag" class="update-title">{{ update.title }}</component>
        <p v-if="update.description">{{ update.description }}</p>
        <slot v-if="embedded" :update="update" />
        <NuxtLink v-else class="editorial-link" :to="updateDestination(update)" :aria-label="(update.causeName || 'Read the update') + ': ' + update.title">
          {{ update.causeName || 'Read the update' }} →
        </NuxtLink>
      </div>
      <img v-if="update.image" :src="imageURL(update.image)" :alt="update.imageAlt || ''" loading="lazy" width="480" height="220">
    </li>
  </ol>
</template>

<script lang="ts">
import type { PropType } from 'vue'
import { formatUpdateDate, updateAnchor, updateDestination } from '~/utils/updates'
import type { UpdateSummary } from '~/utils/updates'

export default defineComponent({
  props: {
    updates: { type: Array as PropType<UpdateSummary[]>, default: () => [] },
    embedded: Boolean,
    headingTag: { type: String as PropType<'h2' | 'h3'>, default: 'h3' },
  },
  data() {
    return { baseURL: useRuntimeConfig().app.baseURL }
  },
  methods: {
    formatUpdateDate,
    updateAnchor,
    updateDestination,
    imageURL(path: string) {
      return path.startsWith('/') && !path.startsWith('//') ? this.baseURL + path.slice(1) : path
    },
  },
})
</script>

<style scoped>
.updates-list { list-style: none; padding: 0; margin: 0; }
.update-row {
  display: grid;
  grid-template-columns: minmax(7rem, 0.7fr) minmax(0, 2fr);
  align-items: start;
  gap: var(--space-4);
  padding-block: var(--space-3);
  scroll-margin-top: var(--space-4);
}
.update-row + .update-row { border-top: 1px solid currentColor; }
.update-row.with-image { grid-template-columns: minmax(7rem, 0.7fr) minmax(0, 1.35fr) minmax(0, 1.55fr); }
time { padding-block-start: var(--space-1); }
.update-title { margin: 0; font-size: var(--text-heading); }
.update-copy p { margin: var(--space-2) 0 0; }
.update-copy .editorial-link { min-height: 2.5rem; }
.update-row img { display: block; width: 100%; height: auto; aspect-ratio: 2.2; object-fit: cover; }
@media (max-width: 650px) {
  .update-row, .update-row.with-image { grid-template-columns: minmax(0, 1fr); gap: var(--space-2); padding-block: var(--space-4); }
}
</style>

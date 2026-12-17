<template>
  <article class="card">
    <CausePhoto v-if="imageURL" class="card-photo" :src="imageURL" :alt="cause.imageAlt || ''" :sun="cause.risingSun" lazy />
    <div class="card-copy">
      <p v-if="cause.headline || cause.location" class="editorial-label" :class="{ 'sun-dot': cause.headline }">
        <template v-if="cause.headline">{{ cause.title }}</template>
        <template v-if="cause.headline && cause.location"> / </template>
        {{ cause.location }}
      </p>
      <h2 :class="{ 'sun-dot': !cause.headline }">{{ cause.headline || cause.title }}</h2>
      <p v-if="cause.description" class="summary">{{ cause.description }}</p>
      <NuxtLink class="editorial-link" :to="cause.path" :aria-label="'Read about the cause: ' + cause.title">
        <span>View cause&nbsp;<span aria-hidden="true">→</span></span>
      </NuxtLink>
    </div>
  </article>
</template>

<script lang="ts">
import type { Collections } from '@nuxt/content'
import type { PropType } from 'vue'

export type CauseSummary = Pick<Collections['causes'], 'path' | 'title' | 'headline' | 'description' | 'image' | 'imageAlt' | 'risingSun' | 'location'>

export default defineComponent({
  name: 'CauseCard',
  props: {
    cause: { type: Object as PropType<CauseSummary>, required: true },
  },
  data() {
    return { baseURL: useRuntimeConfig().app.baseURL }
  },
  computed: {
    imageURL() {
      const image = this.cause.image
      return image?.startsWith('/') && !image.startsWith('//') ? this.baseURL + image.slice(1) : image
    },
  },
})
</script>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--paper);
}

.card-photo {
  aspect-ratio: 16 / 9;
}

.card-copy {
  display: grid;
  align-content: start;
  gap: var(--space-2);
  padding: var(--space-5);
  overflow-wrap: anywhere;
}

h2,
.summary {
  margin: 0;
}
</style>

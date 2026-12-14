<template>
  <article class="card">
    <img v-if="imageURL" :class="{ 'example-image': example }" :src="imageURL" :alt="cause.imageAlt || ''"
      loading="lazy">
    <div class="card-copy">
      <p v-if="example || cause.location" class="editorial-label">
        <span v-if="example" class="sun-dot">Example cause</span>
        <template v-if="example && cause.location"> / </template>
        {{ cause.location }}
      </p>
      <h2>{{ cause.title }}</h2>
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

export type CauseSummary = Pick<Collections['causes'], 'path' | 'title' | 'description' | 'image' | 'imageAlt' | 'location'>

export default defineComponent({
  name: 'CauseCard',
  props: {
    cause: { type: Object as PropType<CauseSummary>, required: true },
    example: Boolean,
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

.card img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.card .example-image {
  object-position: right center;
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

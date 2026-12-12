<template>
  <article class="card">
    <div v-if="cause.image" class="image-wrap">
      <img :src="cause.image" :alt="cause.imageAlt || ''" loading="lazy">
    </div>
    <div class="content">
      <p class="eyebrow">{{ formattedDate }}</p>
      <h3>{{ cause.title }}</h3>
      <p>{{ cause.description }}</p>
      <NuxtLink :to="cause.path">Read the cause <span aria-hidden="true">→</span></NuxtLink>
    </div>
  </article>
</template>

<script lang="ts">
import type { PropType } from 'vue'

export interface CauseSummary {
  path: string
  title: string
  description?: string
  date?: string
  image?: string
  imageAlt?: string
}

export default defineComponent({
  name: 'CauseCard',
  props: {
    cause: {
      type: Object as PropType<CauseSummary>,
      required: true,
    },
  },
  computed: {
    formattedDate(): string {
      if (!this.cause.date) return 'Cause'
      return new Intl.DateTimeFormat('en', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date(this.cause.date))
    },
  },
})
</script>

<style scoped>
.card {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--paper);
  box-shadow: 0 16px 48px rgb(36 51 44 / 7%);
}

.image-wrap {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--blue-light);
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 250ms ease;
}

.card:hover img {
  transform: scale(1.025);
}

.content {
  padding: 1.4rem;
}

.eyebrow {
  margin: 0 0 0.65rem;
  color: var(--blue-darker);
  font: 700 0.72rem/1.2 system-ui, sans-serif;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

h3 {
  margin: 0;
  font-size: clamp(1.35rem, 2vw, 1.75rem);
}

.content>p:not(.eyebrow) {
  color: var(--muted);
  line-height: 1.65;
}

a {
  color: var(--blue-darker);
  font-family: system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;
}
</style>

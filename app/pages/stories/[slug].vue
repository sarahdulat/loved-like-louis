<template>
  <div>
    <SiteHeader />
    <main v-if="story" class="article-shell">
      <NuxtLink class="back" to="/">← All stories</NuxtLink>
      <article>
        <p class="eyebrow">{{ formattedDate }}</p>
        <h1>{{ story.title }}</h1>
        <p class="description">{{ story.description }}</p>
        <img v-if="story.image" class="hero-image" :src="story.image" :alt="story.imageAlt || ''">
        <ContentRenderer class="body" :value="story" />
      </article>
    </main>
  </div>
</template>

<script lang="ts">
import type { Collections } from '@nuxt/content'

export default defineNuxtComponent({
  name: 'StoryPage',
  async asyncData() {
    const route = useRoute()
    const path = `/stories/${String(route.params.slug)}`
    const story = await queryCollection('stories').path(path).first()

    if (!story) {
      throw createError({ statusCode: 404, statusMessage: 'Story not found' })
    }

    return { story }
  },
  data() {
    return {
      story: null as Collections['stories'] | null,
    }
  },
  computed: {
    formattedDate(): string {
      if (!this.story?.date) return ''
      return new Intl.DateTimeFormat('en', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date(this.story.date))
    },
  },
})
</script>

<style scoped>
.article-shell {
  width: min(760px, calc(100% - 2rem));
  margin: 0 auto;
  padding: clamp(3rem, 8vw, 7rem) 0;
}

.back {
  color: var(--leaf);
  font: 700 0.85rem/1.2 system-ui, sans-serif;
  text-decoration: none;
}

article {
  margin-top: 3rem;
}

.eyebrow {
  color: var(--leaf);
  font: 700 0.75rem/1.2 system-ui, sans-serif;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

h1 {
  margin: 0.6rem 0 1rem;
  font-size: clamp(2.7rem, 7vw, 5rem);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.045em;
}

.description {
  color: var(--muted);
  font-size: 1.25rem;
  line-height: 1.7;
}

.hero-image {
  width: 100%;
  margin: 2rem 0;
  border-radius: 1.25rem;
}

.body {
  margin-top: 3rem;
  font-size: 1.1rem;
  line-height: 1.8;
}

.body :deep(h2) {
  margin-top: 2.5rem;
  font-size: 2rem;
}

.body :deep(a) {
  color: var(--leaf);
}

.body :deep(blockquote) {
  margin: 2rem 0;
  padding-left: 1.5rem;
  border-left: 3px solid var(--leaf);
  color: var(--muted);
  font-size: 1.3rem;
  font-style: italic;
}
</style>

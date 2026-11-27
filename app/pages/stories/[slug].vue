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

<style scoped src="../../assets/css/article.css"></style>

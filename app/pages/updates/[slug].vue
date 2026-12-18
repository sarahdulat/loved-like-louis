<template>
  <div>
    <SiteHeader />
    <main id="main-content" tabindex="-1" v-if="update" class="article-shell">
      <NuxtLink class="back editorial-link" to="/updates">← All updates</NuxtLink>
      <article>
        <p class="eyebrow editorial-label">{{ update.category }} · {{ formattedDate }}</p>
        <h1>{{ update.title }}</h1>
        <p class="description">{{ update.description }}</p>
        <ContentRenderer class="body" :value="update" />
      </article>
    </main>
  </div>
</template>

<script lang="ts">
import type { Collections } from '@nuxt/content'

export default defineNuxtComponent({
  name: 'UpdatePage',
  async asyncData() {
    const route = useRoute()
    const path = `/updates/${String(route.params.slug)}`
    const update = await queryCollection('updates').path(path).first()

    if (!update) {
      throw createError({ statusCode: 404, statusMessage: 'Update not found' })
    }

    return { update }
  },
  data() {
    return {
      update: null as Collections['updates'] | null,
    }
  },
  computed: {
    formattedDate(): string {
      if (!this.update?.date) return ''
      return new Intl.DateTimeFormat('en', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date(this.update.date))
    },
  },
})
</script>

<style scoped src="../../assets/css/article.css"></style>

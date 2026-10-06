<template>
  <div>
    <SiteHeader />
    <main v-if="update" class="article-shell">
      <NuxtLink class="back" to="/">← All updates</NuxtLink>
      <article>
        <p class="eyebrow">{{ update.category }} · {{ formattedDate }}</p>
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
</style>

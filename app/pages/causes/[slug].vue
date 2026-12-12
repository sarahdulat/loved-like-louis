<template>
  <div>
    <SiteHeader />
    <main v-if="cause" class="article-shell">
      <!-- <NuxtLink class="back" to="/">← All causes</NuxtLink> -->
      <article>
        <p class="eyebrow">{{ isExample ? 'Example cause' : formattedDate }}</p>
        <h1>{{ cause.title }}</h1>
        <p class="description">{{ cause.description }}</p>
        <img v-if="cause.image" class="hero-image" :src="imageURL" :alt="cause.imageAlt || ''">
        <ContentRenderer class="body" :value="cause" />
        <section v-if="cause.volunteerDetails || cause.volunteerUrl" id="volunteer" class="body volunteer-section"
          aria-labelledby="volunteer-heading">
          <h2 id="volunteer-heading">Volunteer</h2>
          <p v-if="cause.volunteerDetails">{{ cause.volunteerDetails }}</p>
          <p v-if="cause.volunteerUrl"><a :href="cause.volunteerUrl">View the volunteer opportunity</a></p>
        </section>
        <section v-if="updates.length" id="updates" class="body cause-updates" aria-labelledby="cause-updates-heading">
          <h2 id="cause-updates-heading">Updates</h2>
          <article v-for="update in updates" :id="updateAnchor(update.path)" :key="update.path" class="cause-update">
            <p class="eyebrow"><time :datetime="update.date">{{ formatUpdateDate(update.date) }}</time></p>
            <h3>{{ update.title }}</h3>
            <p v-if="update.description">{{ update.description }}</p>
            <ContentRenderer :value="update" />
          </article>
        </section>
      </article>
    </main>
  </div>
</template>

<script lang="ts">
import type { Collections } from '@nuxt/content'
import { formatUpdateDate, updateAnchor } from '~/utils/updates'

export default defineNuxtComponent({
  name: 'CausePage',
  async asyncData() {
    const route = useRoute()
    const slug = String(route.params.slug)
    const path = `/causes/${slug}`
    prerenderRoutes(`/stories/${slug}`)
    const [cause, updates] = await Promise.all([
      queryCollection('causes').path(path).first(),
      queryCollection('updates').where('causeSlug', '=', slug).order('date', 'DESC').order('path', 'ASC').all(),
    ])

    if (!cause) {
      throw createError({ statusCode: 404, statusMessage: 'Cause not found' })
    }

    return { cause, updates }
  },
  data() {
    const config = useRuntimeConfig()
    return {
      baseURL: config.app.baseURL,
      siteOrigin: config.public.siteOrigin,
      cause: null as Collections['causes'] | null,
      updates: [] as Collections['updates'][],
    }
  },
  created() {
    useHead(() => {
      const cause = this.cause
      if (!cause) return {}

      const siteURL = this.siteOrigin ? new URL(this.baseURL, this.siteOrigin) : undefined
      const pageURL = siteURL ? new URL(cause.path.slice(1), siteURL).href : undefined
      const image = this.imageURL
      const shareImage = image && URL.canParse(image, siteURL) ? new URL(image, siteURL).href : undefined

      return {
        title: `${cause.title} | Loved Like Louis`,
        meta: [
          { name: 'description', content: cause.description },
          ...(this.isExample ? [{ name: 'robots', content: 'noindex' }] : []),
          { property: 'og:type', content: 'article' },
          { property: 'og:site_name', content: 'Loved Like Louis' },
          { property: 'og:title', content: cause.title },
          { property: 'og:description', content: cause.description },
          ...(pageURL ? [{ property: 'og:url', content: pageURL }] : []),
          { name: 'twitter:card', content: shareImage ? 'summary_large_image' : 'summary' },
          ...(shareImage ? [
            { property: 'og:image', content: shareImage },
            { property: 'og:image:alt', content: cause.imageAlt },
            { name: 'twitter:image', content: shareImage },
          ] : []),
        ],
      }
    })
  },
  computed: {
    isExample(): boolean {
      return this.cause?.path === '/causes/welcome'
    },
    imageURL() {
      const image = this.cause?.image
      return image?.startsWith('/') && !image.startsWith('//') ? this.baseURL + image.slice(1) : image
    },
    formattedDate(): string {
      if (!this.cause?.date) return ''
      return new Intl.DateTimeFormat('en', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date(this.cause.date))
    },
  },
  methods: { formatUpdateDate, updateAnchor },
})
</script>

<style scoped src="../../assets/css/article.css"></style>

<style scoped>
.volunteer-section,
.cause-updates {
  margin-top: var(--space-6);
  scroll-margin-top: var(--space-5);
}

.cause-update {
  border-top: 1px solid var(--line);
  padding-block: var(--space-4);
  scroll-margin-top: var(--space-5);
}

.cause-update h3 { margin: 0 0 var(--space-2); }
</style>

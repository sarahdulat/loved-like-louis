<template>
  <div>
    <SiteHeader />
    <main id="main-content" tabindex="-1" v-if="cause">
      <FeaturedCause :cause="cause" detail heading-id="cause-title">
        <template #navigation>
          <NuxtLink class="editorial-link" to="/causes">
            <span><span aria-hidden="true">←</span>&nbsp;All causes</span>
          </NuxtLink>
        </template>
      </FeaturedCause>

      <section class="cause-about" aria-labelledby="cause-about-title">
        <div class="site-width about-layout" :class="{ 'with-contacts': hasContacts }">
          <div>
            <h2 id="cause-about-title" class="editorial-heading">About the cause</h2>
            <div class="cause-record">
              <p>First published: {{ formatMonth(cause.date) }}<span v-if="cause.lastConfirmed"> · Last confirmed: {{ formatMonth(cause.lastConfirmed) }}</span></p>
              <a v-if="cause.reportUrl" class="editorial-link" :href="cause.reportUrl" target="_blank" rel="noopener noreferrer">Report outdated information</a>
            </div>
            <ContentRenderer class="body" :value="cause" />
          </div>
          <aside v-if="hasContacts" class="contacts" aria-labelledby="contacts-title">
            <h3 id="contacts-title">{{ cause.initiativeName ? 'Connect with ' + cause.initiativeName : 'Connect with the initiative' }}</h3>
            <a v-if="cause.facebookUrl" class="editorial-link" :href="cause.facebookUrl" target="_blank" rel="noopener noreferrer">Facebook ↗</a>
            <a v-if="cause.linkedinUrl" class="editorial-link" :href="cause.linkedinUrl" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a v-if="cause.threadsUrl" class="editorial-link" :href="cause.threadsUrl" target="_blank" rel="noopener noreferrer">Threads ↗</a>
            <a v-if="cause.instagramUrl" class="editorial-link" :href="cause.instagramUrl" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
            <a v-if="cause.whatsappUrl" class="editorial-link" :href="cause.whatsappUrl" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
            <button v-if="cause.encodedContactEmail" class="contact-copy editorial-link" type="button" @click="copyContactEmail">Copy email ⧉</button>
            <p v-if="contactMessage" role="status">{{ contactMessage }}</p>
            <a v-if="manualEmail" :href="'mailto:' + manualEmail">{{ manualEmail }}</a>
          </aside>
        </div>
      </section>

      <section v-if="updates.length" id="updates" class="editorial-band editorial-band--ink" aria-labelledby="cause-updates-heading">
        <div class="site-width">
          <h2 id="cause-updates-heading" class="editorial-heading">What happened next?</h2>
          <UpdateList :updates="updates" embedded>
            <template #default="{ update }">
              <ContentRenderer class="body update-body" :value="updateBodies[update.path] ?? {}" />
            </template>
          </UpdateList>
        </div>
      </section>

      <section v-if="cause.volunteerDetails || cause.volunteerUrl" id="volunteer" class="volunteer-section editorial-band"
        aria-labelledby="volunteer-heading">
        <div class="site-width volunteer-layout">
          <h2 id="volunteer-heading" class="editorial-heading">Volunteer</h2>
          <div>
            <p v-if="cause.volunteerCommitment" class="editorial-label">{{ cause.volunteerCommitment }}</p>
            <h3 v-if="cause.volunteerTitle">{{ cause.volunteerTitle }}</h3>
            <p v-if="cause.volunteerDetails">{{ cause.volunteerDetails }}</p>
            <a v-if="cause.volunteerUrl" class="editorial-link" :href="cause.volunteerUrl" target="_blank" rel="noopener noreferrer">View the volunteer opportunity ↗</a>
            <button v-else-if="cause.encodedContactEmail" class="contact-copy editorial-link" type="button" @click="copyContactEmail">Copy email ⧉</button>
            <p v-if="contactMessage && !cause.volunteerUrl && cause.encodedContactEmail" role="status">{{ contactMessage }}</p>
            <a v-if="manualEmail && !cause.volunteerUrl && cause.encodedContactEmail" :href="'mailto:' + manualEmail">{{ manualEmail }}</a>
          </div>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<script lang="ts">
import type { Collections } from '@nuxt/content'
import type { UpdateSummary } from '~/utils/updates'

const monthFormat = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })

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

    return {
      cause,
      updates: updates.map(({ path, title, description, date, category, image, imageAlt, location }) =>
        ({ path, title, description, date, category, image, imageAlt, location, causeSlug: slug })),
      updateBodies: Object.fromEntries(updates.map(update => [update.path, update])),
    }
  },
  data() {
    const config = useRuntimeConfig()
    return {
      baseURL: config.app.baseURL,
      siteOrigin: config.public.siteOrigin,
      cause: null as Collections['causes'] | null,
      updates: [] as UpdateSummary[],
      updateBodies: {} as Record<string, Record<string, unknown>>,
      contactMessage: '',
      manualEmail: '',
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
    imageURL() {
      const image = this.cause?.image
      return image?.startsWith('/') && !image.startsWith('//') ? this.baseURL + image.slice(1) : image
    },
    hasContacts(): boolean {
      return !!(this.cause?.facebookUrl || this.cause?.linkedinUrl || this.cause?.threadsUrl || this.cause?.instagramUrl || this.cause?.whatsappUrl || this.cause?.encodedContactEmail)
    },
  },
  methods: {
    formatMonth(value: string) {
      return monthFormat.format(new Date(value))
    },
    async copyContactEmail() {
      const encoded = this.cause?.encodedContactEmail
      if (!encoded) return
      const bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0))
      const email = new TextDecoder().decode(bytes)
      try {
        await navigator.clipboard.writeText(email)
        this.manualEmail = ''
        this.contactMessage = 'Email copied.'
      } catch {
        this.manualEmail = email
        this.contactMessage = 'You can copy the email address below.'
      }
    },
  },
})
</script>

<style scoped src="../../assets/css/article.css"></style>

<style scoped>
.cause-about { background: var(--cream); }
.about-layout { border-top: 1px solid var(--ink); padding-block: var(--section-space); }
.about-layout.with-contacts { display: grid; grid-template-columns: 1.45fr 1fr; gap: var(--space-6); }
.about-layout .body { margin-top: var(--space-3); }
.contacts { border-inline-start: 1px solid var(--ink); padding-inline-start: var(--space-5); }
.contacts h3 { margin: 0 0 var(--space-2); font-size: var(--text-heading); }
.contacts .editorial-link { display: flex; }
.contact-copy { padding: 0; border: 0; background: transparent; color: inherit; cursor: pointer; }
#updates, .volunteer-section { scroll-margin-top: var(--space-4); }
#updates h2 { margin-bottom: var(--space-3); }
.update-body { margin-top: var(--space-2); }
.volunteer-section { background: var(--blue-light); }
.volunteer-layout { display: grid; grid-template-columns: 0.85fr 1.15fr; gap: var(--space-4); }
.volunteer-layout h3 { margin: var(--space-2) 0 0; font-size: var(--text-heading); }
.volunteer-layout p:not(.editorial-label) { margin: var(--space-2) 0 0; }
.cause-record { margin-top: var(--space-2); font-size: var(--text-small); color: var(--muted); }
.cause-record p { margin: 0; }
@media (max-width: 650px) {
  .about-layout.with-contacts, .volunteer-layout { grid-template-columns: minmax(0, 1fr); }
  .contacts { border-inline-start: 0; border-top: 1px solid var(--ink); padding: var(--space-4) 0 0; }
}
</style>

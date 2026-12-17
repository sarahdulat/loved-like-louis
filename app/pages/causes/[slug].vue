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
              <p>First published: {{ formatMonth(cause.date) }}<span v-if="cause.lastConfirmed"> · Last confirmed: {{
                formatMonth(cause.lastConfirmed) }}</span></p>
              <a v-if="cause.reportUrl" class="editorial-link" :href="cause.reportUrl" target="_blank"
                rel="noopener noreferrer">Report outdated information</a>
            </div>
            <ContentRenderer class="body" :value="cause" />
          </div>
          <aside v-if="hasContacts" class="contacts" aria-labelledby="contacts-title">
            <h3 id="contacts-title">
              {{ cause.initiativeName ? 'Connect with ' + cause.initiativeName : 'Connect with the initiative' }}
            </h3>
            <a v-for="link in socialLinks" :key="link.name" class="editorial-link" :href="link.url" target="_blank"
              rel="noopener noreferrer">
              <img :src="baseURL + 'images/share/' + link.name.toLowerCase() + '.svg'" alt="" width="32" height="32">
              <span>{{ link.name }}&nbsp;<span aria-hidden="true">↗</span></span>
            </a>
            <div v-if="cause.encodedContactEmail" class="email-control" @keydown.esc="clearContactStatus">
              <button class="contact-copy editorial-link" type="button" @click="copyContactEmail('connect')">
                <img :src="baseURL + 'images/share/email.svg'" alt="" width="32" height="32">
                <span>Copy email&nbsp;<span aria-hidden="true">⧉</span></span>
              </button>
              <div class="email-status" role="status">
                <template v-if="contactSource === 'connect'">
                  {{ contactMessage }}
                  <a v-if="manualEmail" :href="'mailto:' + manualEmail">{{ manualEmail }}</a>
                </template>
              </div>
            </div>
          </aside>
        </div>
        <CauseGallery v-if="cause.gallery?.length" :photos="cause.gallery" :credit="cause.galleryCredit" />
      </section>

      <section v-if="updates.length" id="updates" class="editorial-band editorial-band--ink"
        aria-labelledby="cause-updates-heading">
        <div class="site-width">
          <h2 id="cause-updates-heading" class="editorial-heading">What happened next?</h2>
          <UpdateList :updates="updates" embedded>
            <template #default="{ update }">
              <ContentRenderer class="body update-body" :value="updateBodies[update.path] ?? {}" />
            </template>
          </UpdateList>
        </div>
      </section>

      <section v-if="cause.volunteerRoles?.length || cause.volunteerUrl" id="volunteer"
        class="volunteer-section editorial-band" aria-labelledby="volunteer-heading">
        <div class="site-width volunteer-layout">
          <div>
            <h2 id="volunteer-heading" class="editorial-heading">Volunteer</h2>
            <p class="volunteer-note">Please contact the cause directly to agree on your role, time commitment and any
              other
              terms. Loved Like Louis shares these opportunities but doesn’t arrange placements or negotiate agreements.
            </p>
          </div>
          <div>
            <div v-for="role in cause.volunteerRoles" :key="role.title" class="volunteer-role">
              <p v-if="cause.volunteerCommitment" class="editorial-label">{{ cause.volunteerCommitment }}</p>
              <h3>{{ role.title }}</h3>
              <p>{{ role.description }}</p>
            </div>
            <a v-if="cause.volunteerUrl" class="editorial-link" :href="cause.volunteerUrl" target="_blank"
              rel="noopener noreferrer">View the volunteer opportunity ↗</a>
            <div v-else-if="cause.encodedContactEmail" class="email-control" @keydown.esc="clearContactStatus">
              To apply: <button class="contact-copy editorial-link" type="button"
                @click="copyContactEmail('volunteer')">Copy
                email
                ⧉</button>
              <div class="email-status" role="status">
                <template v-if="contactSource === 'volunteer'">
                  {{ contactMessage }}
                  <a v-if="manualEmail" :href="'mailto:' + manualEmail">{{ manualEmail }}</a>
                </template>
              </div>
            </div>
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
      contactSource: '',
      contactTimer: undefined as ReturnType<typeof setTimeout> | undefined,
      contactMessage: '',
      manualEmail: '',
    }
  },
  beforeUnmount() {
    this.clearContactStatus()
  },
  created() {
    useHead(() => {
      const cause = this.cause
      if (!cause) return {}

      const siteURL = this.siteOrigin ? new URL(this.baseURL, this.siteOrigin) : undefined
      const pageURL = siteURL ? new URL(cause.path.slice(1) + '/', siteURL).href : undefined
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
    socialLinks() {
      return [
        { name: 'Facebook', url: this.cause?.facebookUrl },
        { name: 'Instagram', url: this.cause?.instagramUrl },
        { name: 'LinkedIn', url: this.cause?.linkedinUrl },
        { name: 'Threads', url: this.cause?.threadsUrl },
        { name: 'WhatsApp', url: this.cause?.whatsappUrl },
      ].filter(link => link.url)
    },
    hasContacts(): boolean {
      return this.socialLinks.length > 0 || !!this.cause?.encodedContactEmail
    },
  },
  methods: {
    formatMonth(value: string) {
      return monthFormat.format(new Date(value))
    },
    clearContactStatus() {
      clearTimeout(this.contactTimer)
      this.contactSource = ''
      this.contactMessage = ''
      this.manualEmail = ''
    },
    async copyContactEmail(source: 'connect' | 'volunteer') {
      const encoded = this.cause?.encodedContactEmail
      if (!encoded) return
      this.clearContactStatus()
      this.contactSource = source
      const bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0))
      const email = new TextDecoder().decode(bytes)
      try {
        await navigator.clipboard.writeText(email)
        if (this.contactSource !== source) return
        this.contactMessage = 'Email copied.'
        this.contactTimer = setTimeout(this.clearContactStatus, 3000)
      } catch {
        if (this.contactSource !== source) return
        this.manualEmail = email
        this.contactMessage = 'Copy this address:'
      }
    },
  },
})
</script>

<style scoped src="../../assets/css/article.css"></style>

<style scoped>
.cause-about {
  background: var(--cream);
}

.about-layout {
  border-top: 1px solid var(--ink);
  padding-block: var(--section-space);
}

.about-layout.with-contacts {
  display: grid;
  grid-template-columns: 1.45fr 1fr;
  gap: var(--space-6);
}

.about-layout .body {
  margin-top: var(--space-3);
}

.contacts {
  border-inline-start: 1px solid var(--ink);
  padding-inline-start: var(--space-5);
}

.contacts h3 {
  margin: 0 0 var(--space-2);
  font-size: var(--text-heading);
}

.contacts .editorial-link {
  display: flex;
  gap: var(--space-3);
  font-size: var(--text-small);
}

.contacts img {
  padding: var(--space-2);
  border-radius: 50%;
  background: var(--blue-light);
}

.contacts .editorial-link:is(:hover, :focus-visible) img {
  background: color-mix(in srgb, var(--blue-light) 65%, var(--paper));
}

@media (prefers-reduced-motion: no-preference) {
  .contacts img {
    transition: background-color 160ms ease-out;
  }
}

.email-control {
  position: relative;
  width: fit-content;
}

.email-status {
  position: absolute;
  inset-block-end: calc(100% + var(--space-1));
  inset-inline-start: 0;
  z-index: 2;
  width: max-content;
  max-width: min(15rem, 80vw);
  background: var(--ink);
  color: var(--paper);
  font-size: var(--text-small);
  overflow-wrap: anywhere;
}

.email-status:not(:empty) {
  padding: var(--space-2) var(--space-3);
}

.email-status a {
  display: block;
}

.contact-copy {
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

#updates,
.volunteer-section {
  scroll-margin-top: var(--space-4);
}

#updates h2 {
  margin-bottom: var(--space-3);
}

.update-body {
  margin-top: var(--space-2);
}

.volunteer-section {
  background: var(--blue-light);
}

.volunteer-layout {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: var(--space-4);
}

.volunteer-role+.volunteer-role {
  margin-top: var(--space-4);
  border-top: 1px solid var(--blue-border);
  padding-top: var(--space-3);
}

.volunteer-layout .email-control {
  margin-top: var(--space-3);
}

.volunteer-layout h3 {
  margin: var(--space-2) 0 0;
  font-size: var(--text-heading);
}

.volunteer-layout p:not(.editorial-label) {
  margin: var(--space-2) 0 0;
}

.volunteer-layout .volunteer-note {
  max-width: 42ch;
  font-size: var(--text-small);
}

.cause-record {
  margin-top: var(--space-2);
  font-size: var(--text-small);
  color: var(--muted);
}

.cause-record p {
  margin: 0;
}

@media (max-width: 650px) {

  .about-layout.with-contacts,
  .volunteer-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .contacts {
    border-inline-start: 0;
    border-top: 1px solid var(--ink);
    padding: var(--space-4) 0 0;
  }
}
</style>

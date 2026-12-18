<template>
  <div>
    <SiteHeader overlap-hero />
    <main id="main-content" tabindex="-1" v-if="cause">
      <FeaturedCause :cause="cause" detail heading-id="cause-title">
        <template #navigation>
          <NuxtLink class="editorial-link" to="/causes">
            <span><span aria-hidden="true">←</span>&nbsp;All causes</span>
          </NuxtLink>
        </template>
      </FeaturedCause>

      <section class="cause-about" aria-labelledby="cause-about-title">
        <div class="site-width about-layout" :class="{ 'with-sidebar': hasSidebar }">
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
          <aside v-if="hasSidebar" class="cause-sidebar">
            <section v-if="hasContacts" class="contacts" aria-labelledby="contacts-title">
              <h3 id="contacts-title" class="editorial-label">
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
            </section>
            <section v-if="cause.atAGlance?.length" class="glance" aria-labelledby="glance-title">
              <h3 id="glance-title" class="editorial-label">At a glance</h3>
              <ul>
                <li v-for="fact in cause.atAGlance" :key="fact.label">
                  <span>{{ fact.value }}</span>
                  {{ fact.label }}
                </li>
              </ul>
              <a v-if="cause.supportUrl || cause.donationUrl" class="editorial-link" :href="cause.supportUrl || cause.donationUrl"
                target="_blank" rel="noopener noreferrer">Support this cause ↗</a>
            </section>
            <section v-if="cause.personalNote" class="personal-note" aria-labelledby="note-title">
              <h3 id="note-title" class="editorial-label">{{ cause.personalNote.title }}</h3>
              <p>{{ cause.personalNote.text }}</p>
              <p><span class="handwritten-signature">{{ cause.personalNote.signature }}</span></p>
            </section>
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
          <div class="volunteer-opportunities">
            <div v-for="role in cause.volunteerRoles" :key="role.title" class="volunteer-role">
              <p v-if="cause.volunteerCommitment" class="editorial-label">{{ cause.volunteerCommitment }}</p>
              <h3>{{ role.title }}</h3>
              <p>{{ role.description }}</p>
            </div>
            <a v-if="cause.volunteerUrl" class="editorial-link" :href="cause.volunteerUrl" target="_blank"
              rel="noopener noreferrer">View the volunteer opportunity ↗</a>
          </div>
          <div v-if="!cause.volunteerUrl && cause.encodedContactEmail" class="email-control" @keydown.esc="clearContactStatus">
            <button class="contact-copy editorial-link" type="button" @click="copyContactEmail('volunteer')">
              Copy email to apply
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="8" y="8" width="13" height="13" rx="2" />
                <path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1" />
              </svg>
            </button>
            <div class="email-status" role="status">
              <template v-if="contactSource === 'volunteer'">
                {{ contactMessage }}
                <a v-if="manualEmail" :href="'mailto:' + manualEmail">{{ manualEmail }}</a>
              </template>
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
    hasSidebar(): boolean {
      return this.hasContacts || !!this.cause?.atAGlance?.length || !!this.cause?.personalNote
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

.about-layout.with-sidebar {
  display: grid;
  grid-template-columns: 1.45fr 1fr;
  gap: var(--space-6);
}

.about-layout .body {
  margin-top: var(--space-3);
}

.cause-sidebar {
  border-inline-start: 1px solid var(--ink);
  padding-inline-start: var(--space-5);
}

.cause-sidebar > section + section { margin-top: var(--space-6); }
.personal-note {
  border-top: 1px solid var(--line);
  padding-top: var(--space-4);
}
.personal-note h3 { margin: 0; }
.personal-note p {
  margin: var(--space-3) 0 0;
  font: 500 var(--text-lead)/1.55 var(--serif);
}
.glance h3 { margin: 0; }
.glance ul {
  list-style: none;
  margin: var(--space-3) 0 0;
  padding: 0;
}
.glance li {
  border-top: 1px solid var(--line);
  padding-block: var(--space-3);
  font-size: var(--text-small);
}
.glance span {
  display: block;
  margin-bottom: var(--space-1);
  font: var(--weight-heading) clamp(2rem, 3vw, 2.5rem)/1.1 var(--serif);
}
@media (max-width: 650px) {
  .glance ul {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: var(--space-4);
  }
  .glance span { font-size: clamp(1.4rem, 6.5vw, 2rem); }
}

.contacts h3 {
  margin: 0 0 var(--space-2);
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

@media (min-width: 651px) {
  .volunteer-layout:has(> .email-control) {
    grid-template-rows: auto 1fr;
    row-gap: var(--space-3);
    align-items: start;
  }

  .volunteer-layout:has(> .email-control) .volunteer-opportunities {
    grid-area: 1 / 2 / 3 / 3;
  }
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

  .about-layout.with-sidebar,
  .volunteer-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .cause-sidebar {
    border-inline-start: 0;
    border-top: 1px solid var(--ink);
    padding: var(--space-4) 0 0;
  }
}
</style>

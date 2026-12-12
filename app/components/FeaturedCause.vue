<template>
  <section class="featured-cause" :aria-labelledby="headingId">
    <div class="site-width">
      <p class="eyebrow">One cause at a time</p>
      <h2 :id="headingId">
        {{ cause.title }}
      </h2>

      <div class="cause-layout" :class="{ 'with-image': cause.image }">
        <img v-if="cause.image" class="cause-image" :src="imageURL" :alt="cause.imageAlt || ''" loading="lazy">

        <div class="cause-details">
          <div class="cause-meta">
            <span class="cause-status">
              <img :src="iconBase + 'new-cause.svg'" alt="">
              {{ example ? 'Example cause' : 'New cause' }}
            </span>
            <span v-if="cause.location">{{ cause.location }}</span>
          </div>
          <p class="cause-summary">{{ cause.description }}</p>

          <template v-if="cause.fundraisingFocus">
            <img class="divider" :src="iconBase + 'divider.svg'" alt="">
            <h3 class="eyebrow">{{ example ? 'Example fundraising focus' : 'Current fundraising focus' }}</h3>
            <div class="fundraising">
              <img :src="iconBase + 'fundraising.svg'" alt="">
              <p>{{ cause.fundraisingFocus }}</p>
            </div>
          </template>

          <img class="divider" :src="iconBase + 'divider.svg'" alt="">
          <h3 class="eyebrow">{{ example ? 'Example ways to help' : 'How you can help' }}</h3>
          <div class="actions">
            <component :is="example ? 'button' : 'a'" v-if="example || cause.donationUrl" class="action donate"
              :href="cause.donationUrl" :type="example ? 'button' : undefined" :disabled="example || undefined">
              <img :src="iconBase + 'donate.svg'" alt="">
              Donate
              <img class="external-icon" :src="iconBase + 'external.svg'" alt="">
            </component>
            <div v-if="cause.path" ref="shareControl" class="share-control" @keydown.esc="closeShareMenu"
              @focusout="closeShareOnFocusOut">
              <button ref="shareButton" class="action share" type="button" :aria-expanded="!!shareURL"
                @click="toggleShareMenu">
                <img :src="iconBase + 'share.svg'" alt="">
                Share
              </button>
              <div v-if="shareURL" class="share-menu">
                <a v-for="option in shareOptions" :key="option.label" :href="option.href"
                  :target="option.external ? '_blank' : undefined"
                  :rel="option.external ? 'noopener noreferrer' : undefined">
                  {{ option.label }}
                </a>
                <button type="button" @click="copyCauseLink">Copy link</button>
              </div>
            </div>
            <NuxtLink v-if="cause.path && (cause.volunteerDetails || cause.volunteerUrl)" class="action volunteer"
              :to="{ path: cause.path, hash: '#volunteer' }">
              <img :src="iconBase + 'volunteer.svg'" alt="">
              Volunteer
            </NuxtLink>
          </div>
          <p v-if="shareMessage" class="share-message" role="status">{{ shareMessage }}</p>
          <label v-if="manualShareURL" class="share-field">
            Cause link
            <input :value="manualShareURL" readonly @focus="selectShareURL">
          </label>
          <NuxtLink v-if="cause.path" class="learn-more" :to="cause.path">
            <span>Learn more</span>
            <img :src="baseURL + 'images/arrow.svg'" alt="">
          </NuxtLink>
        </div>
      </div>

      <slot />
    </div>
  </section>
</template>

<script lang="ts">
import type { Collections } from '@nuxt/content'
import type { PropType } from 'vue'

export type FeaturedCauseData = Pick<Collections['causes'],
  'title' | 'description' | 'image' | 'imageAlt' | 'location' | 'fundraisingFocus' | 'donationUrl' | 'volunteerUrl' | 'volunteerDetails'>
  & Partial<Pick<Collections['causes'], 'path'>>

export default defineComponent({
  props: {
    cause: { type: Object as PropType<FeaturedCauseData>, required: true },
    headingId: { type: String, default: undefined },
    example: Boolean,
  },
  data() {
    return {
      baseURL: useRuntimeConfig().app.baseURL,
      shareURL: '',
      shareMessage: '',
      manualShareURL: '',
    }
  },
  mounted() {
    document.addEventListener('pointerdown', this.closeShareOnOutsidePointer, true)
  },
  beforeUnmount() {
    document.removeEventListener('pointerdown', this.closeShareOnOutsidePointer, true)
  },
  computed: {
    iconBase() {
      return this.baseURL + 'images/featured-cause/'
    },
    imageURL() {
      const { image } = this.cause
      return image?.startsWith('/') && !image.startsWith('//') ? this.baseURL + image.slice(1) : image
    },
    shareOptions() {
      const url = encodeURIComponent(this.shareURL)
      const title = encodeURIComponent(this.cause.title)
      const text = encodeURIComponent(this.cause.title + ' ' + this.shareURL)
      return [
        { label: 'X', href: `https://twitter.com/intent/tweet?text=${title}&url=${url}`, external: true },
        { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${url}`, external: true },
        { label: 'Threads', href: `https://www.threads.com/intent/post?text=${text}`, external: true },
        { label: 'WhatsApp', href: `https://wa.me/?text=${text}`, external: true },
        { label: 'Email', href: `mailto:?subject=${title}&body=${url}`, external: false },
      ]
    },
  },
  methods: {
    toggleShareMenu() {
      const { path } = this.cause
      if (!path) return
      this.shareURL = this.shareURL ? '' : new URL(this.$router.resolve(path).href, window.location.origin).href
      this.shareMessage = ''
      this.manualShareURL = ''
    },
    closeShareMenu() {
      if (!this.shareURL) return
      this.shareURL = ''
      const button = this.$refs.shareButton
      if (button instanceof HTMLButtonElement) button.focus()
    },
    closeShareOnFocusOut(event: FocusEvent) {
      if (event.currentTarget instanceof HTMLElement && event.relatedTarget instanceof Node
        && !event.currentTarget.contains(event.relatedTarget)) {
        this.shareURL = ''
      }
    },
    closeShareOnOutsidePointer(event: PointerEvent) {
      if (!this.shareURL) return
      const control = this.$refs.shareControl
      if (control instanceof HTMLElement && event.target instanceof Node && !control.contains(event.target)) {
        this.shareURL = ''
      }
    },
    async copyCauseLink() {
      const url = this.shareURL
      this.closeShareMenu()
      try {
        await navigator.clipboard.writeText(url)
        this.shareMessage = 'Cause link copied.'
      } catch {
        this.manualShareURL = url
        this.shareMessage = 'Copy the cause link below.'
      }
    },
    selectShareURL(event: FocusEvent) {
      if (event.target instanceof HTMLInputElement) event.target.select()
    },
  },
})
</script>

<style scoped>
.featured-cause {
  background: var(--blue-light);
  padding-block: var(--section-space);
}

h2 {
  margin: var(--space-3) 0 var(--space-5);
  font-size: var(--text-featured);
  line-height: 1.02;
  overflow-wrap: anywhere;
}

h2 a {
  text-decoration: none;
}

h2 a:hover {
  text-underline-offset: 0.15em;
}

.cause-layout {
  display: grid;
  gap: clamp(var(--space-5), 5vw, var(--space-7));
}

.with-image {
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
}

.cause-image {
  display: block;
  width: 100%;
  aspect-ratio: 802 / 729;
  object-fit: cover;
  border-radius: var(--radius);
}

.cause-meta,
.cause-status,
.fundraising,
.actions,
.action {
  display: flex;
  align-items: center;
}

.eyebrow,
.cause-meta {
  font: 750 var(--text-label)/1.3 var(--sans);
  letter-spacing: 0.045em;
  text-transform: uppercase;
}

.eyebrow {
  margin: 0;
}

.cause-meta,
.actions {
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-4);
}

.cause-status {
  gap: var(--space-2);
}

.cause-status img {
  width: 0.75rem;
  height: auto;
}

.cause-summary {
  margin: var(--space-4) 0 0;
  max-width: 60ch;
  font-size: var(--text-lead);
}

.divider {
  display: block;
  width: 100%;
  height: 1px;
  margin-block: var(--space-4);
}

.fundraising {
  gap: var(--space-3);
  margin-top: var(--space-3);
}

.fundraising img {
  width: var(--space-7);
  height: auto;
  flex: none;
}

.fundraising p {
  margin: 0;
  font: 600 var(--text-subheading)/1.2 'Fraunces', Georgia, serif;
}

.actions {
  margin-top: var(--space-3);
  gap: var(--space-2);
}

.action {
  font: 750 var(--text-action)/1.25 var(--sans);
  text-transform: uppercase;
  gap: var(--space-2);
  min-height: 2.75rem;
  padding: var(--space-2) var(--space-3);
  border: 0;
  border-radius: var(--radius);
  color: inherit;
  text-decoration: none;
  cursor: pointer;
}

.action:disabled {
  cursor: default;
}

.action:not(:disabled):hover {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.action img {
  width: 1.25rem;
  height: auto;
}

.action .external-icon {
  width: 0.875rem;
}

.donate {
  background: var(--sun);
}

.share {
  background: var(--blue);
}

.share-control {
  position: relative;
}

.share-menu {
  position: absolute;
  z-index: 1;
  inset-block-start: calc(100% + var(--space-1));
  inset-inline-start: 0;
  display: grid;
  min-width: 9rem;
  border: 1px solid var(--blue-border);
  background: var(--paper);
  color: var(--ink);
}

.share-menu>* {
  padding: var(--space-2) var(--space-3);
  border: 0;
  background: transparent;
  color: inherit;
  font-size: var(--text-small);
  font-weight: 700;
  text-align: start;
  text-decoration: none;
  cursor: pointer;
}

.share-menu> :is(:hover, :focus-visible) {
  background: var(--blue-light);
}

.volunteer {
  background: var(--coral-light);
}

.learn-more {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 2.75rem;
  margin-top: var(--space-2);
  font: 750 var(--text-action)/1.25 var(--sans);
  text-decoration: none;
  text-transform: uppercase;
}

.learn-more span {
  text-decoration: underline var(--coral);
  text-decoration-thickness: 0.15em;
  text-underline-offset: 0.24em;
}

.learn-more:hover span {
  text-decoration-color: var(--coral-light);
}

.learn-more img {
  width: 1em;
  height: auto;
}

.share-message,
.share-field {
  margin-block: var(--space-2) 0;
  font-size: var(--text-small);
}

.share-field {
  display: block;
}

.share-field input {
  display: block;
  width: 100%;
  margin-top: var(--space-1);
  padding: var(--space-2);
}

@media (max-width: 760px) {
  .with-image {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>

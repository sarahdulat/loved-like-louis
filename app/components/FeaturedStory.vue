<template>
  <section class="featured-story" :aria-labelledby="headingId">
    <div class="site-width">
      <p class="eyebrow">One story at a time</p>
      <h2 :id="headingId">
        <NuxtLink :to="story.path">{{ story.title }}</NuxtLink>
      </h2>

      <div class="story-layout" :class="{ 'with-image': story.image }">
        <img v-if="story.image" class="story-image" :src="imageURL" :alt="story.imageAlt || ''" loading="lazy">

        <div class="story-details">
          <div class="story-meta">
            <span class="story-status">
              <img :src="iconBase + 'new-story.svg'" alt="">
              New story
            </span>
            <span v-if="story.location">{{ story.location }}</span>
          </div>
          <p class="story-summary">{{ story.description }}</p>

          <template v-if="story.fundraisingFocus">
            <img class="divider" :src="iconBase + 'divider.svg'" alt="">
            <h3 class="eyebrow">Current fundraising focus</h3>
            <div class="fundraising">
              <img :src="iconBase + 'fundraising.svg'" alt="">
              <p>{{ story.fundraisingFocus }}</p>
            </div>
          </template>

          <img class="divider" :src="iconBase + 'divider.svg'" alt="">
          <h3 class="eyebrow">How you can help</h3>
          <div class="actions">
            <a v-if="story.donationUrl" class="action donate" :href="story.donationUrl">
              <img :src="iconBase + 'donate.svg'" alt="">
              Donate
              <img class="external-icon" :src="iconBase + 'external.svg'" alt="">
            </a>
            <button class="action share" type="button" @click="shareStory">
              <img :src="iconBase + 'share.svg'" alt="">
              Share
            </button>
            <a v-if="story.volunteerUrl" class="action volunteer" :href="story.volunteerUrl">
              <img :src="iconBase + 'volunteer.svg'" alt="">
              Volunteer
            </a>
          </div>
          <p v-if="shareMessage" class="share-message" role="status">{{ shareMessage }}</p>
          <label v-if="manualShareURL" class="share-field">
            Story link
            <input :value="manualShareURL" readonly @focus="selectShareURL">
          </label>
        </div>
      </div>

      <slot />
    </div>
  </section>
</template>

<script lang="ts">
import type { Collections } from '@nuxt/content'
import type { PropType } from 'vue'

export type FeaturedStoryData = Pick<Collections['stories'],
  'path' | 'title' | 'description' | 'image' | 'imageAlt' | 'location' | 'fundraisingFocus' | 'donationUrl' | 'volunteerUrl'>

export default defineComponent({
  props: {
    story: { type: Object as PropType<FeaturedStoryData>, required: true },
    headingId: { type: String, default: undefined },
  },
  data() {
    return {
      baseURL: useRuntimeConfig().app.baseURL,
      shareMessage: '',
      manualShareURL: '',
    }
  },
  computed: {
    iconBase() {
      return this.baseURL + 'images/featured-story/'
    },
    imageURL() {
      const { image } = this.story
      return image?.startsWith('/') && !image.startsWith('//') ? this.baseURL + image.slice(1) : image
    },
  },
  methods: {
    async shareStory() {
      const url = new URL(this.$router.resolve(this.story.path).href, window.location.origin).href
      this.shareMessage = ''
      this.manualShareURL = ''

      if (navigator.share) {
        try {
          await navigator.share({ title: this.story.title, url })
          return
        } catch (error) {
          if (error instanceof DOMException && error.name === 'AbortError') return
        }
      }

      try {
        await navigator.clipboard.writeText(url)
        this.shareMessage = 'Story link copied.'
      } catch {
        this.manualShareURL = url
        this.shareMessage = 'Copy the story link below.'
      }
    },
    selectShareURL(event: FocusEvent) {
      if (event.target instanceof HTMLInputElement) event.target.select()
    },
  },
})
</script>

<style scoped>
.featured-story {
  background: var(--blue-light);
  padding-block: var(--section-space);
}

h2 {
  margin: var(--space-4) 0 var(--space-5);
  font-size: var(--text-title);
}

h2 a {
  text-decoration: none;
}

h2 a:hover {
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

.story-layout {
  display: grid;
  gap: clamp(var(--space-5), 5vw, var(--space-7));
}

.with-image {
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
}

.story-image {
  display: block;
  width: 100%;
  aspect-ratio: 802 / 729;
  object-fit: cover;
  border-radius: var(--space-2);
}

.story-meta,
.story-status,
.fundraising,
.actions,
.action {
  display: flex;
  align-items: center;
}

.eyebrow,
.story-meta,
.action {
  font: 700 var(--text-small)/1.35 var(--sans);
  text-transform: uppercase;
}

.eyebrow {
  margin: 0;
}

.story-meta,
.actions {
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-4);
}

.story-status {
  gap: var(--space-2);
}

.story-status img {
  width: 0.75rem;
  height: auto;
}

.story-summary {
  margin: var(--space-4) 0 0;
  max-width: 60ch;
  font-size: var(--text-lead);
  font-weight: 600;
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
  gap: var(--space-2);
  min-height: 2.75rem;
  padding: var(--space-2) var(--space-3);
  border: 0;
  border-radius: var(--space-2);
  color: inherit;
  text-decoration: none;
  cursor: pointer;
}

.action:hover {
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

.volunteer {
  background: var(--coral-light);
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

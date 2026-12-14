<template>
  <section class="featured-cause" :aria-labelledby="headingId">
    <div class="cause-hero" :class="{ 'has-image': cause.image }">
      <img v-if="cause.image" class="cause-image" :src="imageURL" :alt="cause.imageAlt || ''" fetchpriority="high">
      <div v-if="$slots.navigation" class="site-width cause-hero-navigation">
        <slot name="navigation" />
      </div>
      <div class="site-width cause-hero-copy">
        <p class="editorial-label sun-dot">
          {{ example ? 'Example cause' : (detail && cause.initiativeName ? cause.initiativeName : 'Today’s cause') }}
          <template v-if="cause.location"> <span class="location">/</span> {{ cause.location }}</template>
        </p>
        <component :is="detail ? 'h1' : 'h2'" :id="headingId" class="cause-title">{{ cause.title }}</component>
        <NuxtLink v-if="!detail && cause.path" class="editorial-link" :to="cause.path">View cause →</NuxtLink>
      </div>
    </div>

    <div class="editorial-band cause-overview">
      <div class="site-width">
        <div class="overview-layout">
          <p class="cause-summary">{{ cause.description }}</p>
          <div>
            <template v-if="cause.fundraisingFocus">
              <p class="editorial-label">What donations help provide</p>
              <p class="fundraising">{{ cause.fundraisingFocus }}</p>
            </template>
          <div class="actions">
            <component :is="example ? 'button' : 'a'" v-if="example || cause.donationUrl" class="action primary-action donate"
              :href="cause.donationUrl" :type="example ? 'button' : undefined" :disabled="example || undefined">
              Donate
              <img class="external-icon" :src="iconBase + 'external.svg'" alt="">
            </component>
            <ShareLinks v-if="cause.path" :path="cause.path" :title="cause.title" show-icon />
            <NuxtLink v-if="cause.path && (cause.volunteerDetails || cause.volunteerUrl)" class="action editorial-link"
              :to="{ path: cause.path, hash: '#volunteer' }">
              <span>Volunteer&nbsp;<span aria-hidden="true">{{ detail ? '↓' : '→' }}</span></span>
            </NuxtLink>
          </div>
          </div>
        </div>
        <slot />
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import type { Collections } from '@nuxt/content'
import type { PropType } from 'vue'

export type FeaturedCauseData = Pick<Collections['causes'],
  'title' | 'initiativeName' | 'description' | 'image' | 'imageAlt' | 'location' | 'fundraisingFocus' | 'donationUrl' | 'volunteerUrl' | 'volunteerDetails'>
  & Partial<Pick<Collections['causes'], 'path'>>

export default defineComponent({
  props: {
    cause: { type: Object as PropType<FeaturedCauseData>, required: true },
    headingId: { type: String, default: undefined },
    example: Boolean,
    detail: Boolean,
  },
  data() {
    return { baseURL: useRuntimeConfig().app.baseURL }
  },
  computed: {
    iconBase() {
      return this.baseURL + 'images/featured-cause/'
    },
    imageURL() {
      const { image } = this.cause
      return image?.startsWith('/') && !image.startsWith('//') ? this.baseURL + image.slice(1) : image
    },
  },
})
</script>

<style scoped>
.cause-hero {
  --link-underline: #ffb3a5;
  --link-underline-hover: #ffd1c8;
  display: grid;
  align-items: center;
  position: relative;
  isolation: isolate;
  min-height: clamp(17rem, 40.5vw, 32rem);
  padding-block: var(--section-space);
  background: var(--ink);
  color: var(--cream);
}
.cause-hero:has(> .cause-hero-navigation) {
  grid-template-rows: auto 1fr;
  row-gap: var(--space-3);
}
.cause-hero.has-image::after {
  position: absolute;
  z-index: -1;
  inset: 0;
  content: '';
  background: linear-gradient(90deg, rgb(0 18 24 / 78%), rgb(0 18 24 / 66%) 72%, transparent);
}
.cause-image {
  position: absolute;
  z-index: -2;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 48%;
}
.cause-hero :focus-visible { outline-color: var(--cream); }
.cause-hero-copy .editorial-label { max-width: min(65vw, 34rem); }
.location { margin-inline: var(--space-2); }
.cause-title {
  max-width: 11ch;
  margin: var(--space-3) 0 0;
  font-size: var(--text-featured);
  line-height: 1.06;
  overflow-wrap: anywhere;
}
.cause-hero-copy .editorial-link { margin-top: var(--space-2); }
.cause-overview { background: var(--cream); }
.overview-layout { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-6); }
.cause-summary { margin: 0; max-width: 32ch; font-size: clamp(1.15rem, 2.4vw, 1.8rem); line-height: 1.42; }
.fundraising {
  margin: var(--space-2) 0 0;
  font: var(--weight-heading) var(--text-heading)/1.24 var(--serif);
}
.actions { display: flex; align-items: flex-start; flex-wrap: wrap; gap: var(--space-2) var(--space-4); }
.fundraising + .actions { margin-top: var(--space-4); }
.action {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 2.75rem;
  padding: 0;
  border: 0;
  color: inherit;
  font: var(--weight-action) 1rem/1.4 var(--sans);
  cursor: pointer;
}
.action:not(.primary-action) { background: transparent; }
.action:disabled { cursor: default; }
.action img { width: 1.125rem; height: auto; }
.donate { padding-inline: var(--space-3); }
@media (max-width: 650px) {
  .overview-layout { grid-template-columns: minmax(0, 1fr); gap: var(--space-4); }
  .cause-image { object-position: 62% center; }
  .cause-hero.has-image::after { background: rgb(0 18 24 / 68%); }
  .cause-hero-copy .editorial-label { max-width: none; }
}
</style>

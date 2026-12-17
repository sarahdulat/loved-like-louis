<template>
  <section class="featured-cause" :aria-labelledby="headingId">
    <div class="cause-hero" :class="{ 'has-image': cause.image }">
      <CausePhoto v-if="imageURL" class="cause-image" :src="imageURL" :alt="cause.imageAlt || ''" :sun="cause.risingSun" />
      <div v-if="$slots.navigation" class="site-width cause-hero-navigation">
        <slot name="navigation" />
      </div>
      <div class="site-width cause-hero-copy">
        <p class="editorial-label sun-dot">
          {{ cause.headline ? cause.title : cause.initiativeName || cause.title }}
          <template v-if="cause.location"> <span class="location">/</span> {{ cause.location }}</template>
        </p>
        <component :is="detail ? 'h1' : 'h2'" :id="headingId" class="cause-title" :class="{ 'has-headline': cause.headline }">{{ cause.headline || cause.title }}</component>
        <NuxtLink v-if="!detail && cause.path" class="editorial-link" :to="cause.path">View cause →</NuxtLink>
      </div>
    </div>

    <div class="editorial-band cause-overview">
      <div class="site-width">
        <div class="overview-layout">
          <div>
            <p class="editorial-label">Cause in focus</p>
            <p class="cause-summary">{{ cause.description }}</p>
          </div>
          <div>
            <template v-if="cause.fundraisingFocus">
              <p class="editorial-label">What donations help provide</p>
              <p class="fundraising">{{ cause.fundraisingFocus }}</p>
            </template>
          <div class="actions">
            <a v-if="cause.donationUrl" class="primary-action donate" :href="cause.donationUrl" target="_blank" rel="noopener noreferrer">
              Donate
              <img class="external-icon" :src="iconBase + 'external.svg'" alt="">
            </a>
            <ShareLinks v-if="cause.path" :path="cause.path" :title="cause.title" show-icon />
            <NuxtLink v-if="cause.path && (cause.volunteerRoles?.length || cause.volunteerUrl)" class="action editorial-link"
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
  'title' | 'headline' | 'initiativeName' | 'description' | 'image' | 'imageAlt' | 'risingSun' | 'location' | 'fundraisingFocus' | 'donationUrl' | 'volunteerUrl' | 'volunteerRoles'>
  & Partial<Pick<Collections['causes'], 'path'>>

export default defineComponent({
  props: {
    cause: { type: Object as PropType<FeaturedCauseData>, required: true },
    headingId: { type: String, default: undefined },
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
  min-height: var(--cause-hero-height, clamp(17rem, 40.5vw, 32rem));
  padding-block: var(--cause-hero-padding, var(--section-space));
  background: var(--ink);
  color: var(--cream);
}
.cause-hero:has(> .cause-hero-navigation) {
  grid-template-rows: auto 1fr;
  row-gap: var(--space-3);
}
.cause-hero:has(.grounds) {
  --grounds-offset: min(0px, 23cqh - 13.725cqw);
  min-height: max(29vw, var(--cause-hero-height, clamp(17rem, 40.5vw, 32rem)));
}

.cause-hero.has-image::after {
  position: absolute;
  z-index: -1;
  inset: 0;
  content: '';
  background: var(--ink);
  mask-image: linear-gradient(
    90deg,
    rgb(0 0 0 / 68%),
    rgb(0 0 0 / 75%) 28%,
    rgb(0 0 0 / 70%) 42%,
    rgb(0 0 0 / 61%) 52%,
    rgb(0 0 0 / 46%) 61%,
    rgb(0 0 0 / 26%) 70%,
    rgb(0 0 0 / 10%) 79%,
    rgb(0 0 0 / 2%) 90%,
    transparent
  );
}
.cause-hero > .cause-image {
  position: absolute;
  z-index: -2;
  inset: 0;
  width: 100%;
  height: 100%;
}
.cause-hero :focus-visible { outline-color: var(--cream); }
.cause-hero-copy .editorial-label { max-width: min(65vw, 34rem); }
.location { margin-inline: var(--space-2); }
.cause-title {
  max-width: var(--cause-title-width, 11ch);
  margin: var(--space-3) 0 0;
  font-size: var(--text-featured);
  line-height: 1.06;
  overflow-wrap: anywhere;
}
.cause-title.has-headline {
  max-width: min(55vw, 17ch);
  font-size: clamp(2.25rem, 5vw, 4.25rem);
  text-wrap: balance;
}
.cause-hero-copy .editorial-link { margin-top: var(--space-2); }
.cause-overview {
  padding-block: var(--cause-overview-padding, var(--section-space));
  background: var(--cream);
}
.overview-layout { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-6); }
.editorial-label + .cause-summary { margin-top: var(--space-2); }
.cause-summary { margin: 0; max-width: 32ch; font-size: clamp(1.125rem, 2vw, 1.375rem); line-height: 1.42; }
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
.action { background: transparent; }
.donate img { width: 1.125rem; height: auto; }
@media (max-width: 650px) {
  .cause-summary { font-size: 1.15rem; }
  .cause-title.has-headline { max-width: 22ch; }
  .overview-layout { grid-template-columns: minmax(0, 1fr); gap: var(--space-4); }
  .cause-hero.has-image::after { mask-image: none; opacity: 0.68; }
  .cause-hero-copy .editorial-label { max-width: none; }
  .cause-hero:has(.grounds) .editorial-label { max-width: 64vw; }
  .cause-hero:has(.grounds) .location { display: block; font-size: 0; height: 0; }
}
</style>

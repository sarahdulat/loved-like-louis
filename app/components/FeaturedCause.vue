<template>
  <section class="featured-cause" :aria-labelledby="headingId">
    <div class="cause-hero" :class="{ 'has-image': cause.image }">
      <CausePhoto v-if="imageURL" class="cause-image" :src="imageURL" :alt="cause.imageAlt || ''" :sun="cause.risingSun" />
      <div v-if="$slots.navigation" class="site-width cause-hero-navigation">
        <slot name="navigation" />
      </div>
      <div class="site-width cause-hero-copy">
        <CauseIdentity :cause="cause" />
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
              <p class="cause-fundraising">{{ cause.fundraisingFocus }}</p>
            </template>
            <CauseActions :cause="cause" :detail="detail" />
          </div>
        </div>
        <slot />
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import CauseIdentity from './CauseIdentity.vue'
import CauseActions from './CauseActions.vue'
import type { Collections } from '@nuxt/content'
import type { PropType } from 'vue'

export type FeaturedCauseData = Pick<Collections['causes'],
  'title' | 'headline' | 'initiativeName' | 'description' | 'image' | 'imageAlt' | 'risingSun' | 'location' | 'fundraisingFocus' | 'donationUrl' | 'volunteerUrl' | 'volunteerRoles'>
  & Partial<Pick<Collections['causes'], 'path'>>

export default defineComponent({
  components: { CauseActions, CauseIdentity },
  props: {
    cause: { type: Object as PropType<FeaturedCauseData>, required: true },
    headingId: { type: String, default: undefined },
    detail: Boolean,
  },
  data() {
    return { baseURL: useRuntimeConfig().app.baseURL }
  },
  computed: {
    imageURL() {
      const { image } = this.cause
      return image?.startsWith('/') && !image.startsWith('//') ? this.baseURL + image.slice(1) : image
    },
  },
})
</script>

<style scoped>
.cause-hero {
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
.cause-title {
  max-width: var(--cause-title-width, 11ch);
}
.cause-title.has-headline { max-width: min(55vw, 17ch); }
.cause-hero-copy .editorial-link { margin-top: var(--space-2); }
.cause-overview {
  padding-block: var(--cause-overview-padding, var(--section-space));
  background: var(--cream);
}
.overview-layout { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: min(var(--space-6), 3.25vw); }
.cause-fundraising + .actions { margin-top: var(--space-4); }
@media (max-width: 650px) {
  .cause-title.has-headline { max-width: 22ch; }
  .overview-layout { grid-template-columns: minmax(0, 1fr); gap: var(--space-4); }
  .cause-hero.has-image::after { mask-image: none; opacity: 0.68; }
  .cause-hero-copy .editorial-label { max-width: none; }
  .cause-hero:has(.grounds) .editorial-label { max-width: 64vw; }
}
</style>

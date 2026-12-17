<template>
  <div>
    <SiteHeader overlap-hero />
    <main id="main-content" tabindex="-1">
      <section class="mission editorial-band">
        <div class="site-width">
          <h1 class="editorial-heading">Every child deserves to be loved like Louis.</h1>
          <p>We spotlight one grassroots cause at a time, connecting you directly with people caring for children and
            families.</p>
        </div>
      </section>

      <FeaturedCause v-if="featured" class="home-spotlight" :cause="featured" heading-id="cause-heading">
        <ul v-if="moreCauses.length" class="more-causes">
          <li v-for="item in moreCauses" :key="item.path">
            <NuxtLink :to="item.path">{{ item.title }}</NuxtLink>
          </li>
        </ul>
      </FeaturedCause>

      <section v-if="updates.length" class="editorial-band editorial-band--ink" aria-labelledby="updates-heading">
        <div class="site-width">
          <div class="updates-heading">
            <h2 id="updates-heading" class="editorial-heading">What happened next?</h2>
            <NuxtLink class="editorial-link" to="/updates">View all updates →</NuxtLink>
          </div>
          <UpdateList :updates="updates" />
        </div>
      </section>

      <section id="about" class="origin editorial-band" aria-labelledby="origin-title">
        <div class="site-width origin-layout">
          <OriginPhoto class="origin-thumbnail" />
          <div>
            <p class="editorial-label">Why Loved Like Louis exists</p>
            <h2 id="origin-title">A mother’s wish for every child</h2>
            <p>When I held my newborn son Louis, I wished every child could feel as loved and cared for as he did. I
              couldn’t reach every child myself, but I could help more people find those who are already caring for
              children in their communities. Loved Like Louis shares their causes and makes it easier to support their
              work directly.</p>
            <NuxtLink class="editorial-link" to="/about">Read our story →</NuxtLink>
          </div>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<script lang="ts">
import type { FeaturedCauseData } from '~/components/FeaturedCause.vue'
import { queryListedUpdates } from '~/utils/updates'
import type { UpdateSummary } from '~/utils/updates'

export default defineNuxtComponent({
  name: 'HomePage',
  setup() {
    const config = useRuntimeConfig()
    const home = new URL(config.app.baseURL, config.public.siteOrigin)
    const image = new URL('images/share/homepage.png', home).href
    const imageAlt = 'A woman holds a child by the sea. Every child deserves to be loved like Louis. We spotlight grassroots causes helping children and families. lovedlikelouis.org'
    const title = 'Loved Like Louis | Grassroots Causes for Children and Families'
    const description = 'Discover grassroots causes helping children and families around the world. Donate directly, volunteer your skills or share their work.'
    useSeoMeta({
      title,
      description,
      ogType: 'website',
      ogSiteName: 'Loved Like Louis',
      ogUrl: home.href,
      ogTitle: title,
      ogDescription: description,
      ogImage: image,
      ogImageType: 'image/png',
      ogImageWidth: 1200,
      ogImageHeight: 630,
      ogImageAlt: imageAlt,
      twitterCard: 'summary_large_image',
      twitterTitle: title,
      twitterDescription: description,
      twitterImage: image,
      twitterImageAlt: imageAlt,
    })
  },
  async asyncData() {
    const [causes, updates] = await Promise.all([
      queryCollection('causes')
        .order('featured', 'DESC').order('date', 'DESC')
        .select('path', 'title', 'headline', 'description', 'image', 'imageAlt', 'risingSun', 'location', 'fundraisingFocus', 'donationUrl', 'volunteerUrl', 'volunteerRoles', 'initiativeName').all(),
      queryListedUpdates().then(items => items.slice(0, 2)),
    ])
    return {
      causes,
      updates,
    }
  },
  data() {
    return {
      causes: [] as FeaturedCauseData[],
      updates: [] as UpdateSummary[],
    }
  },
  computed: {
    featured(): FeaturedCauseData | undefined { return this.causes[0] },
    moreCauses(): FeaturedCauseData[] { return this.causes.slice(1) },
  },
})
</script>

<style scoped>
.mission {
  background: var(--cream);
}

.mission p {
  margin: var(--space-3) 0 0;
  text-wrap: balance;
  font-size: var(--text-lead);
}

.home-spotlight :deep(.cause-overview) {
  background: var(--ink);
  color: var(--cream);
  --link-underline: #ffb3a5;
  --link-underline-hover: #ffd1c8;
}

.home-spotlight :deep(.cause-overview .editorial-label) {
  color: var(--blue-light);
}

.home-spotlight :deep(.share-trigger),
.home-spotlight :deep(.share-menu) {
  color: var(--ink);
}

.home-spotlight :deep(.cause-overview :focus-visible) {
  outline-color: var(--cream);
}

.home-spotlight :deep(.share-menu :focus-visible) {
  outline-color: var(--ink);
  outline-offset: -3px;
}

.more-causes {
  margin-bottom: 0;
}

.updates-heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-5);
  margin-bottom: var(--space-4);
}

.origin {
  background: var(--blue-light);
}

.origin-layout {
  display: grid;
  align-items: start;
  gap: var(--space-6);
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.4fr);
}

.origin-thumbnail {
  width: 100%;
  aspect-ratio: 1 / 1.06;
}

.origin h2 {
  margin: var(--space-3) 0 0;
  font-size: var(--text-title);
}

.origin p:not(.editorial-label) {
  margin: var(--space-3) 0;
}

@media (min-width: 651px) {
  .mission {
    padding-block: var(--space-5);
  }

  .mission p {
    line-height: 1.45;
  }

  .home-spotlight {
    --cause-hero-height: clamp(18rem, 43svh, 28rem);
    --cause-hero-padding: var(--space-5);
    --cause-title-width: 14ch;
    --cause-overview-padding: var(--space-5);
  }
}

@media (max-width: 650px) {

  .origin-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
  }
}
</style>

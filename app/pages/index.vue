<template>
  <div>
    <SiteHeader overlap-hero />
    <main id="main-content" tabindex="-1">
      <section class="mission editorial-band">
        <div class="site-width mission-layout">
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
          <img :src="baseURL + 'images/v2/origin.jpg'"
            alt="A woman holding a child beside a mountain lake, with a golden sun above the ridge" loading="lazy"
            width="511" height="695">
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
  head() {
    return { title: 'Loved Like Louis | Grassroots Causes for Children and Families' }
  },
  async asyncData() {
    const [causes, updates] = await Promise.all([
      queryCollection('causes')
        .order('featured', 'DESC').order('date', 'DESC')
        .select('path', 'title', 'description', 'image', 'imageAlt', 'risingSun', 'location', 'fundraisingFocus', 'donationUrl', 'volunteerUrl', 'volunteerDetails', 'initiativeName').all(),
      queryListedUpdates().then(items => items.slice(0, 2)),
    ])
    return {
      causes,
      updates,
    }
  },
  data() {
    return {
      baseURL: useRuntimeConfig().app.baseURL,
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

.mission-layout,
.origin-layout {
  display: grid;
  align-items: start;
  gap: var(--space-6);
}

.mission-layout {
  grid-template-columns: 1.2fr 1fr;
}

.mission p {
  margin: 0;
  font-size: var(--text-lead);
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
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.4fr);
}

.origin img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1.06;
  object-fit: cover;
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
    --cause-summary-size: clamp(1.125rem, 2vw, 1.375rem);
  }
}

@media (max-width: 650px) {

  .mission-layout,
  .origin-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
  }
}
</style>

<template>
  <div>
    <SiteHeader overlap-hero />
    <main id="main-content">
      <section class="hero">
        <div class="site-width">
          <h1>Every child deserves to be loved like Louis.</h1>
          <p>We share the work of people caring for children and families in their communities and make it easier to
            support them directly.</p>
        </div>
      </section>

      <FeaturedCause v-if="spotlightCause" :cause="spotlightCause" :example="!featured" heading-id="cause-heading">
        <ul v-if="moreCauses.length" class="more-causes">
          <li v-for="item in moreCauses" :key="item.path">
            <NuxtLink :to="item.path">{{ item.title }}</NuxtLink>
          </li>
        </ul>
      </FeaturedCause>

      <!-- <section id="how-it-works" class="outreach" aria-labelledby="outreach-heading">
        <div class="site-width">
          <h2 id="outreach-heading" class="section-label">Could your cause be next?</h2>
          <div class="cards">
            <OutreachCard v-for="card in cards" :key="card.title" v-bind="card" />
          </div>
          <div id="submit-a-cause" class="outreach-action">
            <NuxtLink class="text-link" to="/submit-a-cause">
              <span>Submit a cause</span><img :src="baseURL + 'images/arrow.svg'" alt="">
            </NuxtLink>
          </div>
        </div>
      </section> -->

      <section v-if="updates.length" class="updates-section" aria-labelledby="updates-heading">
        <div class="site-width">
          <div class="updates-header">
            <div>
              <p class="section-label">What happened next?</p>
              <h2 id="updates-heading">Updates</h2>
            </div>
            <NuxtLink class="text-link" to="/updates">
              <span>View all updates</span><img :src="baseURL + 'images/arrow.svg'" alt="">
            </NuxtLink>
          </div>
          <UpdateList :updates="updates" />
        </div>
      </section>

      <section id="about" class="site-width about">
        <div class="about-panel">
          <div class="portrait">
            <img :src="baseURL + 'images/louis-original.jpg'" alt="A woman holding a child by the sea" loading="lazy">
          </div>
          <div>
            <p class="about-label">Why Loved Like Louis exists</p>
            <h2>A mother’s wish for every child</h2>
            <p class="about-copy">When I held my newborn son Louis, I wished every child could feel as loved and cared
              for as
              he did. I couldn’t reach every child myself, but I could help more people find those who are already
              caring for
              children in their communities. Loved Like Louis highlights their causes and makes it easier to support
              their
              work
              directly.</p>
            <NuxtLink class="text-link about-link" to="/about">
              <span>How we began</span><img :src="baseURL + 'images/arrow.svg'" alt="">
            </NuxtLink>
          </div>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<script lang="ts">
import type { FeaturedCauseData } from '~/components/FeaturedCause.vue'
import { spotlightCriteria } from '~/utils/spotlight-criteria'

import { queryListedUpdates } from '~/utils/updates'
import type { UpdateSummary } from '~/utils/updates'

export default defineNuxtComponent({
  name: 'HomePage',
  async asyncData() {
    const [causes, updates] = await Promise.all([
      queryCollection('causes')
        .order('featured', 'DESC').order('date', 'DESC')
        .select('path', 'title', 'description', 'image', 'imageAlt', 'location', 'fundraisingFocus', 'donationUrl', 'volunteerUrl', 'volunteerDetails').all(),
      queryListedUpdates().then(items => items.slice(0, 2)),
    ])
    return {
      causes: causes.filter(cause => cause.path !== '/causes/welcome'),
      sampleCause: causes.find(cause => cause.path === '/causes/welcome') ?? null,
      updates,
    }
  },
  data() {
    return {
      baseURL: useRuntimeConfig().app.baseURL,
      causes: [] as FeaturedCauseData[],
      sampleCause: null as FeaturedCauseData | null,
      updates: [] as UpdateSummary[],
      cards: [
        spotlightCriteria,
        {
          title: 'How we can help',
          icon: 'help.svg',
          items: [
            'Give your cause its own page and our full attention, one cause at a time',
            'Link visitors directly to your donation page—with no fees or percentage taken by Loved Like Louis',
            'Make it easy to learn more, share your cause, and respond to current remote volunteer opportunities',
          ],
        },
      ],
    }
  },
  computed: {
    featured(): FeaturedCauseData | undefined { return this.causes[0] },
    spotlightCause(): FeaturedCauseData | null { return this.featured ?? this.sampleCause },
    moreCauses(): FeaturedCauseData[] { return this.causes.slice(1) },
  },
})
</script>

<style scoped>
.hero {
  background: var(--cream);
  padding-block: clamp(1.5rem, 3vw, 2rem);
}

h1 {
  margin: 0;
  font-size: var(--text-mission);
  line-height: 1.04;
  text-wrap: balance;
}

.hero p {
  max-width: 60ch;
  margin: var(--space-4) 0 0;
  font-size: var(--text-lead);
}

.text-link {
  min-height: 2.75rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-action);
  font-weight: 750;
  text-transform: uppercase;
}

.text-link {
  gap: var(--space-2);
  text-decoration: none;
}

.text-link span {
  text-decoration: underline;
  text-decoration-color: var(--coral);
  text-underline-offset: 0.24em;
  text-decoration-thickness: 0.15em;
}

.text-link:hover span {
  text-decoration-color: var(--coral-light);
}

.text-link img {
  display: block;
  width: 1.15em;
  height: auto;
}

.section-label {
  margin: 0 0 var(--space-3);
  font: 750 var(--text-label)/1.25 var(--sans);
  letter-spacing: 0.045em;
  text-transform: uppercase;
}

.outreach {
  background: var(--cream);
  padding-block: var(--section-space);
}

.cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5);
}

.outreach-action {
  text-align: right;
  margin-top: var(--space-3);
}

.about {
  padding-block: var(--section-space);
}

.about-panel {
  display: grid;
  grid-template-columns: minmax(0, 561fr) minmax(0, 883fr);
  align-items: center;
  gap: var(--space-5);
  padding: var(--space-5);
  background: var(--coral-light);
  border-radius: var(--radius);
}

.portrait {
  position: relative;
  aspect-ratio: 561 / 374;
  overflow: hidden;
  border-radius: var(--radius);
}

.portrait img {
  position: absolute;
  width: 157.73%;
  height: 372.76%;
  left: -31.17%;
  top: -176.17%;
}

.about-label {
  margin: 0 0 var(--space-2);
  font: 750 var(--text-label)/1.25 var(--sans);
  letter-spacing: 0.045em;
  text-transform: uppercase;
}

.about h2 {
  margin: 0;
}

.about-copy {
  margin: var(--space-3) 0 0;
  max-width: 60ch;
}

.about-link {
  margin-top: var(--space-2);
}

.more-causes {
  padding-left: 1.25em;
}

.updates-section {
  background: var(--cream);
  padding-block: var(--section-space);
}

.updates-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-5);
  margin-bottom: var(--space-5);
}

.updates-header h2 {
  margin: 0;
  font-size: var(--text-title);
}

@media (max-width: 760px) {

  .cards,
  .about-panel {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
  }

}

@media (max-width: 450px) {
  .outreach-action {
    text-align: left;
  }
}
</style>

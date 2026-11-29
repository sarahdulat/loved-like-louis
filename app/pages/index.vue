<template>
  <div>
    <SiteHeader overlap-hero />
    <main id="main-content">
      <section class="hero">
        <div class="site-width">
          <h1>Every child deserves to be loved like Louis.</h1>
          <p>Loved Like Louis shares one grassroots story at a time, helping more people discover meaningful work for
            children and families, and support them directly.</p>
          <div class="hero-actions">
            <!-- <NuxtLink class="button" to="/nominate">Nominate a story</NuxtLink> -->
            <a class="text-link" href="nominate">
              <span>Learn how it works</span><img :src="baseURL + 'images/arrow.svg'" alt="">
            </a>
          </div>
        </div>
      </section>

      <section class="site-width story" aria-labelledby="story-heading">
        <h2 id="story-heading" class="section-label">One story at a time</h2>
        <div class="story-feature">
          <div class="story-art">
            <img v-if="featured?.image" :src="assetURL(featured.image)" :alt="featured.imageAlt || ''">
            <img v-else class="story-illustration" :src="baseURL + 'images/story-illustration.svg'" alt="">
          </div>
          <div class="story-copy">
            <template v-if="featured">
              <h3>{{ featured.title }}</h3>
              <p>{{ featured.description }}</p>
              <NuxtLink class="button" :to="featured.path">Read the story</NuxtLink>
            </template>
            <template v-else>
              <h3>Help us find the first story.</h3>
              <p>We’re looking for people and small grassroots initiatives already caring for children and families in
                their communities. Know someone whose work deserves more attention?</p>
              <NuxtLink class="button" to="/nominate">Nominate a story</NuxtLink>
            </template>
          </div>
        </div>
        <ul v-if="moreStories.length" class="more-stories">
          <li v-for="item in moreStories" :key="item.path">
            <NuxtLink :to="item.path">{{ item.title }}</NuxtLink>
          </li>
        </ul>
      </section>

      <section id="how-it-works" class="outreach" aria-labelledby="outreach-heading">
        <div class="site-width">
          <h2 id="outreach-heading" class="section-label">Could your story be next?</h2>
          <div class="cards">
            <OutreachCard v-for="card in cards" :key="card.title" v-bind="card" />
          </div>
          <div id="nominate" class="outreach-action">
            <NuxtLink class="text-link" to="/nominate">
              <span>Nominate a story</span><img :src="baseURL + 'images/arrow.svg'" alt="">
            </NuxtLink>
          </div>
        </div>
      </section>

      <section v-if="updates.length" class="site-width updates" aria-labelledby="updates-heading">
        <h2 id="updates-heading" class="section-label">Recent updates</h2>
        <UpdateList :updates="updates" />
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
              children in their communities. Loved Like Louis shares their stories and makes it easier to support their
              work
              directly.</p>
            <NuxtLink class="text-link about-link" to="/about">
              <span>Read our story</span><img :src="baseURL + 'images/arrow.svg'" alt="">
            </NuxtLink>
          </div>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<script lang="ts">
import type { Collections } from '@nuxt/content'
import { spotlightCriteria } from '~/utils/spotlight-criteria'

type Story = Pick<Collections['stories'], 'path' | 'title' | 'description' | 'image' | 'imageAlt'>
type Update = Pick<Collections['updates'], 'path' | 'title' | 'description' | 'date' | 'category'>

export default defineNuxtComponent({
  name: 'HomePage',
  async asyncData() {
    const [stories, updates] = await Promise.all([
      queryCollection('stories').where('path', '<>', '/stories/welcome')
        .order('featured', 'DESC').order('date', 'DESC').select('path', 'title', 'description', 'image', 'imageAlt').all(),
      queryCollection('updates').where('path', '<>', '/updates/first-update')
        .order('date', 'DESC').select('path', 'title', 'description', 'date', 'category').all(),
    ])
    return { stories, updates }
  },
  data() {
    return {
      baseURL: useRuntimeConfig().app.baseURL,
      stories: [] as Story[],
      updates: [] as Update[],
      cards: [
        spotlightCriteria,
        {
          title: 'How we can help',
          icon: 'help.svg',
          items: [
            'Turn your work into a clear, dedicated story and give it our full attention—one story at a time',
            'Link visitors directly to your donation page—with no fees or percentage taken by Loved Like Louis',
            'Make it easy to learn more, share your story, and respond to current remote volunteer opportunities',
          ],
        },
      ],
    }
  },
  computed: {
    featured(): Story | undefined { return this.stories[0] },
    moreStories(): Story[] { return this.stories.slice(1) },
  },
  methods: {
    assetURL(path: string): string {
      return path.startsWith('/') && !path.startsWith('//') ? this.baseURL + path.slice(1) : path
    },
  },
})
</script>

<style scoped>
.hero {
  background: var(--cream);
  text-align: center;
  padding-block: clamp(1.5rem, 3vw, 2rem);
}

h1 {
  margin: 0;
  text-wrap: balance;
}

.hero p {
  max-width: 60ch;
  margin: var(--space-3) auto 0;
  font-size: var(--text-lead);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: var(--space-2) var(--space-5);
  margin-top: var(--space-4);
}

.button,
.text-link {
  min-height: 2.75rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-small);
  font-weight: 700;
  text-transform: uppercase;
}

.button {
  background: var(--sun);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--space-2);
  text-decoration: none;
  text-align: center;
}

.button:hover {
  background: #e8b24a;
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
  text-decoration-color: var(--coral-hover);
}

.text-link img {
  display: block;
  width: 1.15em;
  height: auto;
}

.story {
  padding-block: var(--space-5) var(--section-space);
}

.section-label {
  margin: 0 0 var(--space-3);
  font: 700 1rem/1.25 var(--sans);
  letter-spacing: 0.045em;
  text-transform: uppercase;
}

.story-feature {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: var(--space-5);
}

.story-art {
  align-self: start;
  aspect-ratio: 4 / 3;
  overflow: hidden;
}

.story-art img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.story-art .story-illustration {
  object-position: center top;
}

.story-copy {
  background: var(--cream);
  border-radius: var(--radius);
  padding: var(--space-5);
}

.story-copy h3 {
  margin: 0;
  font-size: var(--text-heading);
}

.story-copy p {
  margin: var(--space-3) 0 var(--space-4);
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
  background: var(--pink);
  border-radius: var(--radius);
}

.portrait {
  position: relative;
  aspect-ratio: 561 / 374;
  overflow: hidden;
  border-radius: 0.65rem;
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
  font-size: var(--text-small);
  font-weight: 700;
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

.more-stories {
  padding-left: 1.25em;
}

.updates {
  padding-top: var(--section-space);
}

@media (max-width: 760px) {

  .story-feature,
  .cards,
  .about-panel {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
  }

  .story-copy {
    grid-row: 1;
  }
}

@media (max-width: 450px) {
  .hero-actions {
    column-gap: var(--space-2);
  }

  .outreach-action {
    text-align: left;
  }
}
</style>

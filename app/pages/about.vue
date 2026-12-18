<template>
  <div>
    <SiteHeader overlap-hero />
    <main id="main-content" tabindex="-1">
      <section class="origin" aria-labelledby="origin-title">
        <OriginPhoto animated />
        <div class="origin-copy">
          <p class="editorial-label">How we began</p>
          <h1 id="origin-title">A mother’s wish for every child</h1>
          <p>When I held my newborn son Louis, I wished every child could feel as loved and cared for as he did. I knew
            I couldn’t reach every child myself, but I could help more people find those who are already showing up for
            children in their communities.</p>

          <p>Many of these efforts are small, personal, and local. They may not have a polished website
            or a large communications team, but their work deserves to be seen and supported.</p>

          <p>Loved Like Louis was created to give that work room to be seen. We spotlight one cause at a time and
            connect visitors to direct ways to learn more, give, share or contribute their time.</p>
          <p>
            <span class="handwritten-signature">Sarah</span><br>
            <span class="editorial-label">Founder</span>
          </p>
        </div>
      </section>

      <section class="editorial-band editorial-band--ink" aria-labelledby="process-title">
        <div class="site-width">
          <header class="process-intro">
            <p class="editorial-label">What we do</p>
            <h2 id="process-title" class="editorial-heading">Share meaningful work. Make it easier to help.</h2>
            <p class="process-lead">Loved Like Louis finds people caring for children and families, shares their causes with care,
              and connects visitors to direct ways of supporting them.</p>
          </header>
          <SpotlightSteps :steps="steps" />
        </div>
      </section>

      <section v-if="spotlight" class="meet editorial-band" aria-labelledby="meet-title">
        <div class="site-width meet-layout">
          <h2 id="meet-title" class="editorial-heading">Meet the cause in focus</h2>
          <NuxtLink class="editorial-link" :to="spotlight.path">{{ spotlight.title }} →</NuxtLink>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<script lang="ts">
export default defineNuxtComponent({
  name: 'AboutPage',
  setup() {
    return { hasPublishedUpdates: useHasPublishedUpdates() }
  },
  async asyncData() {
    const causes = await queryCollection('causes').order('featured', 'DESC').order('date', 'DESC').select('path', 'title').all()
    return { spotlight: causes[0] ?? null }
  },
  computed: {
    steps() {
      const steps = [
        {
          title: 'One cause at a time',
          description: 'We introduce you to the people behind each cause, the families they support and what they need most right now.',
        },
        {
          title: 'A page of their own',
          description: 'Each cause gets a free page with its story, links and contact details. Teams without a website can use it as one.',
        },
        {
          title: 'Direct support',
          description: 'You can donate directly to the cause, volunteer your skills or share the page with someone who might like to help.',
        },
      ]
      if (this.hasPublishedUpdates) {
        steps.push({
          title: 'Updates',
          description: 'When a team sends news, we add it to their page so you can follow along.',
        })
      }
      return steps
    },
  },
  head() {
    return {
      title: 'About | Loved Like Louis',
      meta: [{ name: 'description', content: 'Read how a mother’s wish for every child to feel as loved as her son Louis inspired her to share the work of people caring for children and families.' }],
    }
  },
  data() {
    return {
      spotlight: null as { path: string; title: string } | null,
    }
  },
})
</script>

<style scoped>
.origin {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  background: var(--cream);
}

.origin-media {
  min-height: 24rem;
}

.origin-copy {
  align-self: center;
  padding: var(--section-space) clamp(1.25rem, 4.5vw, 4rem);
  max-width: 38rem;
}

.origin h1 {
  margin: var(--space-4) 0;
  font-size: var(--text-page-title);
  line-height: 1.13;
}

.origin p:not(.editorial-label) {
  margin: var(--space-4) 0 0;
  font-size: var(--text-lead);
}

.process-intro {
  display: grid;
  justify-items: center;
  gap: var(--space-3);
  text-align: center;
  margin-bottom: var(--space-6);
}

.process-lead {
  max-width: 62ch;
  margin: 0;
  font-size: var(--text-lead);
  text-wrap: balance;
}

.meet {
  background: var(--blue-light);
}

.meet-layout {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-5);
}

@media (max-width: 650px) {

  .origin {
    grid-template-columns: minmax(0, 1fr);
  }

  .origin-media {
    min-height: 0;
    height: min(100vw, 27rem);
  }
}
</style>

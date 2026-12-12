<template>
  <div>
    <SiteHeader overlap-hero />
    <main>
      <section class="our-origin" aria-labelledby="our-origin-title">
        <div class="site-width origin-layout">
          <div class="portrait">
            <img :src="baseURL + 'images/louis-original.jpg'" alt="A woman holding a child by the sea"
              fetchpriority="high">
          </div>
          <div class="copy">
            <p class="section-label">How we began</p>
            <h1 id="our-origin-title">A mother’s wish for every child</h1>
            <p>When I held my newborn son Louis, I wished every child could feel as loved and cared for as he did. I
              knew I couldn’t reach every child myself, but I could help more people find those who are already showing
              up for children in their communities.</p>
            <p>Many of these efforts are small, personal, and deeply rooted in place. They may not have a polished
              website or a large communications team, but their work deserves to be understood and supported.</p>
            <p>Loved Like Louis was created to give that work room to be seen. We spotlight one cause at a time and connect
              visitors to direct ways to learn more, give, share or contribute their time.</p>
          </div>
        </div>
      </section>

      <section class="site-width process" aria-labelledby="process-title">
        <div class="section-intro">
          <p class="section-label">What we do</p>
          <h2 id="process-title">Share meaningful work. Make it easier to help.</h2>
          <p class="lead">Loved Like Louis finds people caring for children and families, shares their causes with care,
            and connects visitors to direct ways of supporting them.</p>
        </div>
        <SpotlightSteps :steps="steps" />
      </section>

      <section class="attention" aria-labelledby="attention-title">
        <div class="site-width attention-layout">
          <div class="copy">
            <p class="section-label">Why one cause at a time?</p>
            <h2 id="attention-title">Attention can be a form of support.</h2>
            <p>An endless list of causes can make it difficult to know where to begin. Loved Like Louis slows the
              experience down and gives one cause room to be understood.</p>
            <p>Each spotlight offers a focused introduction and clear ways to help. When the next cause takes its place,
              the earlier cause remains available for anyone who wants to return to it.</p>
          </div>
          <img class="sun" :src="baseURL + 'images/about-sun.svg'" alt="" loading="lazy">
        </div>
      </section>

      <section class="site-width spotlight" aria-labelledby="spotlight-title">
        <div class="spotlight-panel">
          <p class="section-label">One cause in focus</p>
          <h2 id="spotlight-title">Meet the people behind the work.</h2>
          <p class="lead">Each spotlight introduces a grassroots initiative and shows you direct ways to help.</p>
          <NuxtLink class="submit-cause-link" to="/submit-a-cause">
            <span>Submit a cause</span>
            <img :src="baseURL + 'images/arrow.svg'" alt="">
          </NuxtLink>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<script lang="ts">
export default defineNuxtComponent({
  name: 'AboutPage',
  head() {
    return { title: 'About | Loved Like Louis' }
  },
  data() {
    return {
      baseURL: useRuntimeConfig().app.baseURL,
      steps: [
        {
          title: 'Find meaningful work',
          description: 'We seek out people and grassroots initiatives already caring for children and families in their communities.',
        },
        {
          title: 'Share causes with care',
          description: 'We create a dedicated page for each cause so visitors can understand the people, the work, and the current need.',
        },
        {
          title: 'Make support direct',
          description: 'Visitors can learn more, donate through the initiative’s own link, share the cause, or respond to a current need.',
        },
      ],
    }
  },
})
</script>

<style scoped>
.our-origin {
  background: var(--cream);
}

.our-origin,
.process,
.attention,
.spotlight {
  padding-block: var(--section-space);
}

.origin-layout,
.attention-layout {
  display: grid;
  align-items: center;
  gap: var(--space-6);
}

.origin-layout {
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  align-items: start;
}

.portrait {
  position: relative;
  align-self: stretch;
  overflow: hidden;
  border-radius: var(--radius);
}

.portrait img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 63%;
  transform: scale(2.65);
  transform-origin: 50% 63%;
}

.section-label {
  margin: 0 0 var(--space-2);
  font-size: var(--text-small);
  font-weight: 700;
  letter-spacing: 0.045em;
  text-transform: uppercase;
}

h1,
h2,
h3 {
  margin: 0;
}

.copy>p:not(.section-label) {
  margin: var(--space-3) 0 0;
}

.section-intro,
.spotlight-panel {
  text-align: center;
}

.lead {
  margin: var(--space-3) auto 0;
  max-width: 60ch;
  font-size: var(--text-lead);
}

.attention {
  background: var(--blue-light);
}

.attention-layout {
  grid-template-columns: minmax(0, 2.2fr) minmax(0, 1fr);
}

.sun {
  display: block;
  max-width: min(100%, 15rem);
  height: auto;
  justify-self: center;
}

.spotlight-panel {
  background: var(--coral-light);
  padding: var(--space-6) var(--space-5);
  border-radius: var(--radius);
}

.submit-cause-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 2.75rem;
  margin-top: var(--space-3);
  font-size: var(--text-small);
  font-weight: 700;
  text-decoration: none;
  text-transform: uppercase;
}

.submit-cause-link span {
  text-decoration: underline;
  text-decoration-color: var(--coral);
  text-underline-offset: 0.24em;
  text-decoration-thickness: 0.15em;
}

.submit-cause-link:hover span {
  text-decoration-color: var(--coral-light);
}

.submit-cause-link img {
  width: 1.15em;
  height: auto;
}

@media (max-width: 760px) {

  .origin-layout,
  .attention-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
  }

  .origin-layout .copy {
    grid-row: 1;
  }

  .portrait {
    width: min(100%, 17rem);
    aspect-ratio: 630 / 888;
    justify-self: center;
  }

  .sun {
    max-width: min(100%, 8rem);
  }
}
</style>

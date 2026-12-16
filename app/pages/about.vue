<template>
  <div>
    <SiteHeader overlap-hero />
    <main id="main-content" tabindex="-1">
      <section class="origin" aria-labelledby="origin-title">
        <div class="origin-media">
          <div class="origin-scene">
            <img class="origin-photo" :src="baseURL + 'images/v2/about-beach.jpg'"
              alt="A woman holding a child as they look out over the ocean" width="1440" height="2159"
              fetchpriority="high">
            <div class="origin-sky" aria-hidden="true">
              <RisingSun class="origin-sun" />
            </div>
          </div>
        </div>
        <div class="origin-copy">
          <p class="editorial-label">How we began</p>
          <h1 id="origin-title">A mother’s wish for every child</h1>
          <p>When I held my newborn son Louis, I wished every child could feel as loved and cared for as he did. I knew
            I couldn’t reach every child myself, but I could help more people find those who are already showing up for
            children in their communities.</p>

          <p>Many of these efforts are small, personal, and deeply rooted in place. They may not have a polished website
            or a large communications team, but their work deserves to be understood and supported.</p>

          <p>Loved Like Louis was created to give that work room to be seen. We spotlight one cause at a time and
            connect visitors to direct ways to learn more, give, share or contribute their time.</p>
          <p><strong>Sarah, founder</strong></p>
        </div>
      </section>

      <section class="editorial-band editorial-band--ink" aria-labelledby="process-title">
        <div class="site-width">
          <h2 id="process-title" class="editorial-heading">What we do</h2>
          <dl class="process">
            <div>
              <dt class="sun-dot">One cause at a time</dt>
              <dd>We introduce you to grassroots causes helping children and families, one at a time.</dd>
            </div>
            <div>
              <dt class="sun-dot">A page of their own</dt>
              <dd>Every featured cause gets a free page with information about its work, contact details, and links to
                donate or volunteer. If a cause doesn’t have a website, it can share this page while it looks for a
                volunteer to build one.</dd>
            </div>
            <div>
              <dt class="sun-dot">Direct support</dt>
              <dd>You can donate directly to the cause, share its work, or offer your skills.</dd>
            </div>
            <div v-if="hasPublishedUpdates">
              <dt class="sun-dot">Updates</dt>
              <dd>When a team sends news, we add it to their page so you can follow along.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section v-if="spotlight" class="meet editorial-band" aria-labelledby="meet-title">
        <div class="site-width meet-layout">
          <h2 id="meet-title" class="editorial-heading">Meet today’s cause</h2>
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
  head() {
    return { title: 'About | Loved Like Louis' }
  },
  data() {
    return {
      baseURL: useRuntimeConfig().app.baseURL,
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
  position: relative;
  min-height: 24rem;
  overflow: hidden;
  container-type: size;
}

.origin-scene {
  position: absolute;
  inset-block-start: 62%;
  inset-inline-start: 50%;
  width: max(215cqw, 200cqh);
  aspect-ratio: 2 / 3;
  transform: translate(-54%, -62%);
}

.origin-photo {
  display: block;
  width: 100%;
  height: auto;
}

.origin-sky {
  position: absolute;
  inset: 0;
  /* Keep the sun behind the photo’s ocean horizon as the scene crops. */
  clip-path: inset(0 0 42% 0);
  pointer-events: none;
}

.origin-sun {
  inset-block-start: 52%;
  inset-inline-start: 62%;
  width: 11%;
}

@container (max-aspect-ratio: 3 / 4) {
  .origin-sun {
    inset-block-start: 55%;
    inset-inline-start: 59%;
    width: 5.25%;
  }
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

.process {
  margin: var(--space-4) 0 0;
}

.process div {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3) var(--space-5);
  padding: var(--space-4) 0;
}

.process div+div {
  border-top: 1px solid var(--cream);
}

.process dt {
  font: var(--weight-heading) var(--text-heading)/1.25 var(--serif);
}

.process dd {
  margin: 0;
  font-size: var(--text-lead);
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

  .origin,
  .process div {
    grid-template-columns: minmax(0, 1fr);
  }

  .origin-media {
    min-height: 0;
    height: min(100vw, 27rem);
  }
}
</style>

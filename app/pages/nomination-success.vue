<template>
  <div>
    <SiteHeader overlap-hero />
    <main class="confirmation">
      <div class="site-width">
        <article class="confirmation-card">
          <img class="checkmark" :src="baseURL + 'images/nomination-success.svg'" alt="">
          <p class="status">Nomination received</p>
          <h1>Thank you for sharing this story.</h1>
          <p class="intro">We’re grateful you took the time to share this work with us. Every nomination helps Loved
            Like Louis discover more people caring for children and families—and gives us the opportunity to bring their
            stories to a wider community.</p>

          <img class="divider" :src="baseURL + 'images/nomination-success-divider.svg'" alt="">

          <section aria-labelledby="next-steps">
            <h2 id="next-steps">What happens next?</h2>
            <p>We’ll review the information you shared and take time to understand the work. If the story may be a fit,
              we’ll contact you or the initiative before anything is published. Submitting a nomination doesn’t
              guarantee a spotlight.</p>
          </section>

          <div class="confirmation-actions">
            <!-- <NuxtLink class="story-button" :to="storyDestination">
              Read the current story
            </NuxtLink> -->
            <NuxtLink class="another-nomination" :to="{ path: '/nominate', hash: '#nomination-form' }">
              <span>Make another nomination</span>
              <img :src="baseURL + 'images/arrow.svg'" alt="">
            </NuxtLink>
          </div>
        </article>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>

<script lang="ts">
definePageMeta({ path: '/nominate/success' })

export default defineNuxtComponent({
  name: 'NominationSuccessPage',
  async asyncData() {
    const story = await queryCollection('stories').where('path', '<>', '/stories/welcome')
      .order('featured', 'DESC').order('date', 'DESC').select('path').first()

    return { currentStoryPath: story?.path ?? null }
  },
  head() {
    return {
      title: 'Nomination received | Loved Like Louis',
      meta: [{ name: 'robots', content: 'noindex' }],
    }
  },
  data() {
    return { baseURL: useRuntimeConfig().app.baseURL, currentStoryPath: null as string | null }
  },
  computed: {
    storyDestination() {
      return this.currentStoryPath ?? { path: '/', hash: '#story-heading' }
    },
  },
})
</script>

<style scoped>
.confirmation {
  padding-block: var(--section-space) calc(var(--section-space) + var(--space-4));
  border-bottom: var(--space-6) solid var(--paper);
  background: var(--cream);
}

.confirmation-card {
  max-width: 44rem;
  margin-inline: auto;
  padding: clamp(var(--space-5), 4vw, var(--space-7));
  border: 0.1875rem solid var(--blue);
  border-top-width: var(--space-3);
  border-radius: var(--radius);
  background: var(--paper);
  text-align: center;
}

.checkmark {
  display: block;
  width: var(--space-7);
  height: auto;
  margin-inline: auto;
}

.status {
  margin: var(--space-3) 0 var(--space-2);
  color: #396753;
  font-size: var(--text-small);
  font-weight: 750;
  letter-spacing: 0.045em;
  text-transform: uppercase;
}

h1,
h2 {
  margin: 0;
  text-wrap: balance;
}

.intro,
section p {
  max-width: 58ch;
  margin: var(--space-3) auto 0;
}

.intro {
  font-size: var(--text-lead);
}

.divider {
  display: block;
  width: 100%;
  height: 2px;
  margin-block: var(--space-5);
}

.confirmation-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-5);
}

.story-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--space-2);
  background: var(--sun);
  color: var(--ink);
  font-size: var(--text-small);
  font-weight: 700;
  text-decoration: none;
  text-transform: uppercase;
}

.story-button:hover {
  background: var(--sun-hover);
}

.another-nomination {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 2.75rem;
  font-size: var(--text-small);
  font-weight: 700;
  text-decoration: none;
  text-transform: uppercase;
}

.another-nomination span {
  text-decoration: underline;
  text-decoration-color: var(--coral);
  text-underline-offset: 0.24em;
  text-decoration-thickness: 0.15em;
}

.another-nomination:hover span {
  text-decoration-color: var(--coral-light);
}

.another-nomination img {
  width: 1.15em;
  height: auto;
}
</style>

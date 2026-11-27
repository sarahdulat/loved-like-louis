<template>
  <div>
    <SiteHeader overlap-hero />
    <main>
      <section class="hero" aria-labelledby="nominate-title">
        <div class="site-width">
          <p class="section-label">Help us find the next story</p>
          <h1 id="nominate-title">Nominate a story</h1>
          <p class="lead">Know someone doing meaningful work for children and families? Tell us about them or nominate your own work.</p>
        </div>
      </section>

      <section class="site-width section" aria-labelledby="fit-title">
        <h2 id="fit-title" class="section-label">Could your story be a fit?</h2>
        <div class="cards">
          <OutreachCard v-for="card in cards" :key="card.title" v-bind="card" />
        </div>
      </section>

      <div class="spotlight">
        <div class="site-width section">
          <section aria-labelledby="process-title">
            <h2 id="process-title" class="section-label process-title">How the spotlight works</h2>
            <SpotlightSteps :steps="steps" />
          </section>

          <section class="scope" aria-labelledby="scope-title">
            <h2 id="scope-title">What Loved Like Louis does and doesn’t do</h2>
            <div class="scope-columns">
              <div v-for="group in scopeGroups" :key="group.title">
                <h3>{{ group.title }}</h3>
                <ul role="list">
                  <li v-for="item in group.items" :key="item">
                    <img :src="baseURL + 'images/' + group.icon" alt="">
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section id="nomination-form" class="site-width section form-section" aria-labelledby="form-title">
        <h2 id="form-title">Tell us about the work</h2>
        <p class="form-intro">You don’t need perfect answers. Share what you know, and we can follow up.</p>
        <p id="nomination-privacy" class="form-privacy">
          Formspree handles submissions. Please avoid sharing sensitive details or identifying information about children.
          <NuxtLink to="/privacy/">Read our privacy notice</NuxtLink>.
        </p>
        <p class="required-note"><span class="required-mark" aria-hidden="true">*</span> Required fields</p>
        <form :action="nominationEndpoint" method="post" aria-labelledby="form-title" aria-describedby="nomination-privacy" @submit.prevent="submitNomination">
          <fieldset :disabled="sending || submitted" class="form-fields">
            <label>
              Your name <span class="required-mark" aria-hidden="true">*</span>
              <input name="name" autocomplete="name" required>
            </label>
            <label>
              Your email <span class="required-mark" aria-hidden="true">*</span>
              <input name="email" type="email" autocomplete="email" required>
            </label>
            <fieldset class="wide own-work">
              <legend>Are you nominating your own work?</legend>
              <div class="choices">
                <label><input name="ownWork" type="radio" value="yes"> Yes</label>
                <label><input name="ownWork" type="radio" value="no"> No</label>
              </div>
            </fieldset>
            <label>
              Name of the person or initiative <span class="required-mark" aria-hidden="true">*</span>
              <input name="initiative" required>
            </label>
            <label>
              Where are they based?
              <input name="location">
            </label>
            <label class="wide">
              Website or social link
              <input name="website" type="url">
            </label>
            <div class="wide">
              <label for="nomination-work">Tell us about the work <span class="required-mark" aria-hidden="true">*</span></label>
              <p id="nomination-work-hint" class="field-hint">Describe what they do and who it helps, without naming individual children.</p>
              <textarea id="nomination-work" name="work" rows="4" required aria-describedby="nomination-work-hint"></textarea>
            </div>
            <label class="wide">
              What is their current fundraising focus?
              <textarea name="fundraising" rows="3"></textarea>
            </label>
            <label class="wide">
              Donation link, if available
              <input name="donationLink" type="url">
            </label>
            <label class="wide">
              Current remote volunteering opportunities, if any
              <textarea name="volunteering" rows="3"></textarea>
            </label>
            <div class="wide">
              <p class="accuracy-reminder">Please check that the details are accurate to the best of your knowledge.</p>
              <button type="submit" :disabled="sending || submitted">{{ sending ? 'Sending…' : 'Submit nomination' }}</button>
            </div>
          </fieldset>
        </form>
        <p v-if="submissionError" class="form-status" role="alert">{{ submissionError }}</p>
        <p v-if="submitted" class="form-status" role="status">
          Your nomination was received. <NuxtLink to="/nominate/success">See what happens next</NuxtLink>.
        </p>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<script lang="ts">
import { spotlightCriteria } from '~/utils/spotlight-criteria'

export default defineNuxtComponent({
  name: 'NominatePage',
  head() {
    return { title: 'Nominate a story | Loved Like Louis' }
  },
  data() {
    const config = useRuntimeConfig()
    return {
      baseURL: config.app.baseURL,
      nominationEndpoint: config.public.nominationEndpoint,
      sending: false,
      submitted: false,
      submissionError: '',
      cards: [
        spotlightCriteria,
        {
          title: 'What we’ll look for',
          icon: 'nomination-checklist.svg',
          items: [
            'A clear connection to the work and the people it supports',
            'Enough information for us to understand and review it',
            'Direct ways for visitors to learn more or offer support',
          ],
        },
      ],
      steps: [
        { title: 'Tell us about the work' },
        { title: 'We review it and get in touch' },
        { title: 'We create the story with you' },
        {
          title: 'Your story takes the spotlight',
          description: 'Afterward, it remains in the story archive.',
        },
      ],
      scopeGroups: [
        {
          title: 'We do',
          icon: 'scope-check.svg',
          items: [
            'Create each story with the initiative',
            'Link visitors directly to their own donation and contact pages',
            'Highlight current remote volunteer opportunities',
          ],
        },
        {
          title: 'We don’t',
          icon: 'scope-cross.svg',
          items: [
            'Process donations or take a percentage',
            'Manage volunteer arrangements',
            'Guarantee donations, exposure, or volunteer matches',
          ],
        },
      ],
    }
  },
  methods: {
    async submitNomination(event: SubmitEvent) {
      if (this.sending || this.submitted || !(event.currentTarget instanceof HTMLFormElement)) return

      const data = new FormData(event.currentTarget)
      this.submissionError = ''
      this.sending = true

      try {
        const response = await fetch(this.nominationEndpoint, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
          redirect: 'error',
          signal: AbortSignal.timeout(20000),
        })
        if (response.status === 429) {
          this.submissionError = 'Too many nominations were sent in a short time. Please wait a minute before trying again.'
          return
        }

        const result = response.ok ? await response.json() : null
        if (result?.ok !== true) {
          this.submissionError = 'Your nomination could not be submitted. Check the details and try again.'
          return
        }
        this.submitted = true
      } catch {
        this.submissionError = 'We couldn’t confirm that your nomination was received. Your answers are still here if you need to try again.'
      } finally {
        this.sending = false
      }

      if (this.submitted) await this.$router.push('/nominate/success')
    },
  },
})
</script>

<style scoped>
.hero, .spotlight { background: var(--cream); }
.hero, .section { padding-block: var(--section-space); }
.hero, .process-title { text-align: center; }
h1, h2, h3 { margin: 0; }
.section-label { margin: 0 0 var(--space-3); font: 700 1rem/1.25 var(--sans); letter-spacing: 0.045em; text-transform: uppercase; }
.hero .section-label { font-size: var(--text-small); margin-bottom: var(--space-2); }
.lead { max-width: 60ch; margin: var(--space-3) auto 0; font-size: var(--text-lead); }
.cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-5); }
.scope { margin-top: var(--section-space); padding: var(--space-5); background: var(--sage); border-radius: var(--radius); }
.scope-columns { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-5); margin-top: var(--space-4); }
.scope-columns > div + div { border-inline-start: 1px solid var(--line); padding-inline-start: var(--space-5); }
.scope h3 { font: 700 var(--text-small)/1.4 var(--sans); text-transform: uppercase; }
.scope ul { display: grid; gap: var(--space-2); list-style: none; padding: 0; margin: var(--space-3) 0 0; }
.scope li { display: grid; grid-template-columns: 1rem 1fr; align-items: start; gap: var(--space-2); }
.scope li img { width: 1rem; height: auto; margin-top: var(--space-1); }
.form-section { padding-bottom: calc(var(--section-space) + var(--space-4)); scroll-margin-top: var(--space-4); }
.form-intro { margin: var(--space-2) 0 var(--space-3); }
.form-privacy { margin: 0 0 var(--space-5); font-size: var(--text-small); color: var(--muted); }
.required-mark { color: #a52b2b; font-weight: 750; }
.required-note, .field-hint, .accuracy-reminder { font-size: var(--text-small); color: var(--muted); }
.required-note, .accuracy-reminder { margin: 0 0 var(--space-3); }
.field-hint { margin: var(--space-1) 0; }
.form-status { padding: var(--space-3) var(--space-4); border-radius: var(--space-2); background: var(--cream); margin: var(--space-3) 0 0; }
fieldset { min-width: 0; border: 0; padding: 0; margin: 0; }
.form-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-4) var(--space-5); }
.wide { grid-column: 1 / -1; }
.form-fields label, legend { font-weight: 650; }
legend { padding: 0; }
.form-fields label > input:not([type="radio"]), textarea {
  display: block;
  width: 100%;
  min-height: 2.75rem;
  margin-top: var(--space-1);
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--blue);
  border-radius: var(--space-2);
  background: var(--paper);
  color: var(--ink);
}
.choices, .choices label { display: flex; align-items: center; gap: var(--space-2); }
.choices { margin-top: var(--space-2); gap: var(--space-5); }
input[type="radio"] { accent-color: var(--leaf); width: 1rem; height: 1rem; flex: none; margin: 0; }
button { min-height: 2.75rem; padding: var(--space-2) var(--space-4); border: 0; border-radius: var(--space-2); background: var(--sun); color: var(--ink); font-size: var(--text-small); font-weight: 700; text-transform: uppercase; }
button:disabled { opacity: 0.7; }
@media (max-width: 760px) {
  .cards, .scope-columns, .form-fields { grid-template-columns: minmax(0, 1fr); gap: var(--space-4); }
  .scope-columns > div + div { border-inline-start: 0; border-top: 1px solid var(--line); padding: var(--space-4) 0 0; }
}
</style>

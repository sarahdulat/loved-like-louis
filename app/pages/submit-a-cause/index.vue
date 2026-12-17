<template>
  <div>
    <SiteHeader overlap-hero />
    <main id="main-content" tabindex="-1">
      <section class="submit-hero editorial-band" aria-labelledby="submit-cause-title">
        <div class="site-width submit-intro">
          <div>
            <h1 id="submit-cause-title">Submit a cause</h1>
            <p class="lead">Tell us about your own work or someone else’s.</p>
            <p>We welcome people and small grassroots groups helping children and families. You don’t need a website or formal nonprofit status.</p>
          </div>
          <div class="submit-photo">
            <img :src="baseURL + 'images/v2/submit-crafts.jpg'"
              alt="A child drawing on colored paper at a table scattered with craft supplies"
              width="1280" height="920" fetchpriority="high">
            <div class="submit-sun-layer" aria-hidden="true">
              <RisingSun class="submit-sun" />
            </div>
          </div>
        </div>
      </section>

      <section class="editorial-band editorial-band--ink" aria-labelledby="scope-title">
        <div class="site-width">
          <h2 id="scope-title" class="editorial-heading">Before you submit</h2>
          <div class="scope-columns">
            <div>
              <h3 class="sun-dot">What we do</h3>
              <p>We create a free cause page and link people directly to your donation page and volunteer contact.</p>
            </div>
            <div>
              <h3 class="sun-dot">What we don’t do</h3>
              <p>We don’t collect donations, take a fee, or manage volunteer applications.</p>
            </div>
          </div>
          <p class="scope-note">We can’t feature every submission. We’ll get in touch before publishing anything.</p>
        </div>
      </section>

      <section id="cause-submission-form" class="form-section editorial-band" aria-labelledby="form-title">
        <div class="site-width">
          <div class="form-heading">
            <h2 id="form-title" class="editorial-heading">About the cause</h2>
            <p><span class="required-mark" aria-hidden="true">*</span> Required fields</p>
          </div>
          <form :action="causeSubmissionEndpoint" method="post" aria-labelledby="form-title"
            aria-describedby="cause-submission-privacy" @submit.prevent="submitCause">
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
                <legend>Are you submitting your own cause?</legend>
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
                <label for="cause-submission-work">Tell us about the work <span class="required-mark"
                    aria-hidden="true">*</span></label>
                <p id="cause-submission-work-hint" class="field-hint">Describe what they do and who it helps, without naming
                  individual children.</p>
                <textarea id="cause-submission-work" name="work" rows="4" required
                  aria-describedby="cause-submission-work-hint"></textarea>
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
                <button class="primary-action" type="submit" :disabled="sending || submitted">{{ sending ? 'Sending…' : 'Submit a cause →' }}</button>
                <p id="cause-submission-privacy">Formspree handles submissions. <NuxtLink to="/privacy/">Read our privacy notice</NuxtLink>.</p>
              </div>
            </fieldset>
          </form>
          <p v-if="submissionError" class="form-status" role="alert">{{ submissionError }}</p>
          <p v-if="submitted" class="form-status" role="status">
            We received your submission. <NuxtLink to="/submit-a-cause/success">See what happens next</NuxtLink>.
          </p>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<script lang="ts">
export default defineNuxtComponent({
  name: 'SubmitCausePage',
  head() {
    return {
      title: 'Submit a cause | Loved Like Louis',
      meta: [{ name: 'description', content: 'Know someone helping children and families? Submit their cause or your own to Loved Like Louis. No website or formal nonprofit status is required.' }],
    }
  },
  data() {
    const config = useRuntimeConfig()
    return {
      baseURL: config.app.baseURL,
      causeSubmissionEndpoint: config.public.causeSubmissionEndpoint,
      sending: false,
      submitted: false,
      submissionError: '',
    }
  },
  methods: {
    async submitCause(event: SubmitEvent) {
      if (this.sending || this.submitted || !(event.currentTarget instanceof HTMLFormElement)) return

      const data = new FormData(event.currentTarget)
      this.submissionError = ''
      this.sending = true

      try {
        const response = await fetch(this.causeSubmissionEndpoint, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
          redirect: 'error',
          signal: AbortSignal.timeout(20000),
        })
        if (response.status === 429) {
          this.submissionError = 'Too many submissions were sent in a short time. Please wait a minute before trying again.'
          return
        }

        const result = response.ok ? await response.json() : null
        if (result?.ok !== true) {
          this.submissionError = 'We couldn’t send your submission. Check the details and try again.'
          return
        }
        this.submitted = true
      } catch {
        this.submissionError = 'We couldn’t confirm that your submission was received. Your answers are still here if you need to try again.'
      } finally {
        this.sending = false
      }

      if (this.submitted) await this.$router.push('/submit-a-cause/success')
    },
  },
})
</script>

<style scoped>
.submit-hero { background: var(--cream); }
.submit-intro, .scope-columns, .form-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4) var(--space-6);
}
.submit-intro { align-items: center; }
.submit-intro h1 { margin: 0; font-size: var(--text-page-title); line-height: 1.13; }
.submit-intro p { margin: var(--space-3) 0 0; font-size: var(--text-lead); }
.submit-intro .lead { font-size: clamp(1.2rem, 2.5vw, 1.7rem); line-height: 1.38; }
.submit-photo { position: relative; }
.submit-photo > img:first-child { display: block; width: 100%; height: auto; }
.submit-sun-layer {
  position: absolute;
  inset: 0;
  /* Follow the upper edge of the orange paper in the photo. */
  clip-path: polygon(0 0, 100% 0, 100% 55%, 90% 53%, 70% 49%, 0 35%);
  pointer-events: none;
}
.submit-sun { inset-block-start: 37.5%; inset-inline-start: 78%; width: 16%; }
.scope-columns { margin-top: var(--space-4); }
.scope-columns h3 { margin: 0; font-size: var(--text-heading); }
.scope-columns p { margin: var(--space-2) 0 0; max-width: 36ch; }
.scope-note { margin: var(--space-5) 0 0; border-top: 1px solid var(--cream); padding-top: var(--space-3); }
.form-section { background: var(--paper); scroll-margin-top: var(--space-4); }
.form-heading { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: var(--space-2); margin-bottom: var(--space-4); }
.form-heading p, .field-hint, .accuracy-reminder, #cause-submission-privacy { margin: 0; font-size: var(--text-small); }
.form-fields { min-width: 0; padding: 0; margin: 0; border: 0; }
.form-fields label, .own-work legend { font-weight: var(--weight-label); }
.required-mark { color: #a64035; }
.own-work {
  min-width: 0;
  padding: 0;
  margin: 0;
  border: 0;
}
.own-work legend { padding: 0; }
.choices {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-5);
  margin-top: var(--space-2);
}
.choices label {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.choices input {
  accent-color: var(--blue-darker);
  width: 1rem;
  height: 1rem;
  margin: 0;
}
.wide { grid-column: 1 / -1; }
input:not([type="radio"]), textarea {
  display: block;
  width: 100%;
  min-height: 2.75rem;
  margin-top: var(--space-1);
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--ink);
  border-radius: var(--radius);
  background: var(--paper);
  color: var(--ink);
}
textarea { resize: vertical; }
.field-hint, #cause-submission-privacy { margin-top: var(--space-2); }
.accuracy-reminder { margin-bottom: var(--space-2); }
.form-status { padding: var(--space-3); background: var(--paper); }
@media (max-width: 650px) {
  .submit-intro, .scope-columns, .form-fields { grid-template-columns: minmax(0, 1fr); }
}
</style>

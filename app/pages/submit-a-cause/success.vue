<template>
  <SiteInfoPage
    eyebrow="Cause submission received"
    title="Thank you for sharing this cause."
    description="We’re grateful you took the time to share this work with us. Every submission helps Loved Like Louis discover more people caring for children and families and gives us the opportunity to share their work with a wider community."
    body-on-ink
  >
    <section aria-labelledby="next-steps">
      <h2 id="next-steps" class="editorial-heading">What happens next?</h2>
      <p>We’ll review the information you shared and take time to understand the work. If the cause may be a fit,
        we’ll contact you or the initiative before anything is published. Submitting a cause doesn’t guarantee a
        spotlight.</p>
    </section>

    <template #actions>
      <NuxtLink class="editorial-link another-submission" :to="{ path: '/submit-a-cause', hash: '#cause-submission-form' }">
        <span>Submit another cause&nbsp;<span aria-hidden="true">→</span></span>
      </NuxtLink>
    </template>
  </SiteInfoPage>
</template>

<script lang="ts">
export default defineNuxtComponent({
  name: 'CauseSubmissionSuccessPage',
  head() {
    return {
      title: 'Cause submission received | Loved Like Louis',
      meta: [{ name: 'robots', content: 'noindex' }],
    }
  },
})
</script>

<style scoped>
.another-submission { text-transform: uppercase; }
</style>

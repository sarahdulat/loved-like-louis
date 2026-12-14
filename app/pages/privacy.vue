<template>
  <SiteInfoPage
    title="Privacy"
    description="This notice explains what happens to information when you visit Loved Like Louis."
  >
    <section>
      <h2>Visiting this site</h2>
      <p>
        You can browse without creating an account. Loved Like Louis does not use advertising
        trackers or visitor analytics, and the site does not process donations.
      </p>
    </section>

    <section>
      <h2>Cause submissions</h2>
      <p>
        When you submit a cause, the details you enter, including your name and email
        address, are sent to Formspree so Loved Like Louis can review the submission and
        follow up. Please avoid including sensitive details or information that identifies
        children. Learn more in
        <a href="https://formspree.io/legal/privacy-policy/">Formspree’s privacy policy</a>.
      </p>
    </section>

    <section>
      <h2>Website hosting</h2>
      <p>
        GitHub Pages hosts this website. GitHub says it logs and stores visitors’ IP addresses
        for security. You can read more in
        <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</a>.
      </p>
    </section>

    <section>
      <h2>Links to other websites</h2>
      <p>
        Causes may link to independent initiatives and their donation pages. When you follow
        those links, the other website handles any information you provide according to its own
        privacy practices.
      </p>
    </section>
  </SiteInfoPage>
</template>

<script lang="ts">
export default defineNuxtComponent({
  name: 'PrivacyPage',
  head() {
    return { title: 'Privacy | Loved Like Louis' }
  },
})
</script>

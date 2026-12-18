<template>
  <SiteInfoPage
    title="Privacy"
    description="This notice explains what happens to information when you visit Loved Like Louis."
  >
    <section>
      <h2>Visiting this site</h2>
      <p>
        You can browse without creating an account. Loved Like Louis does not process donations.
      </p>
    </section>

    <section id="analytics">
      <h2>Optional analytics</h2>
      <p>
        If you allow analytics, we use Google Analytics through Google Tag Manager to understand
        which pages people visit and how they interact with links and forms. Google may set cookies
        on your device and receive information about your browser and visits.
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Learn how Google uses this information</a>.
      </p>
      <p>We save your choice in this browser. You can change it here at any time.</p>
      <AnalyticsConsent settings />
    </section>

    <section>
      <h2>Cause submissions</h2>
      <p>
        When you submit a cause, the details you enter, including your name and email
        address, are sent to Formspree so Loved Like Louis can review the submission and
        follow up. Please avoid including sensitive details or information that identifies
        children. Learn more in
        <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">Formspree’s privacy policy</a>.
      </p>
    </section>

    <section>
      <h2>Contacting a cause</h2>
      <p>
        We publish contact details that causes share for public enquiries. Anyone can use
        “Copy email” to copy a cause’s address to their device. If copying fails, we show
        the address so you can copy it yourself. Messages you send go directly to the cause.
      </p>
      <p>
        To update or remove your cause’s contact details, email
        <a href="mailto:hello@lovedlikelouis.org">hello@lovedlikelouis.org</a>.
      </p>
    </section>

    <section>
      <h2>Website hosting</h2>
      <p>
        GitHub Pages hosts this website. GitHub says it logs and stores visitors’ IP addresses
        for security. You can read more in
        <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">GitHub’s privacy statement</a>.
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
    return {
      title: 'Privacy | Loved Like Louis',
      meta: [{ name: 'description', content: 'Find out how Loved Like Louis handles your information when you visit the site, submit a cause through Formspree or contact a featured team.' }],
    }
  },
})
</script>

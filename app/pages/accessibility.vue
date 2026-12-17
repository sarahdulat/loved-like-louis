<template>
  <SiteInfoPage
    title="Accessibility"
    description="We want everyone to be able to learn about the causes on Loved Like Louis and find ways to support the people featured here."
  >
    <section>
      <h2>Using this site</h2>
      <p>
        The layout adapts to smaller screens. Pages use headings to organize content, and links
        have a visible focus outline when you move through them with a keyboard. Images that
        convey information can include a text description.
      </p>
    </section>

    <section>
      <h2>What this statement covers</h2>
      <p>
        This statement covers the Loved Like Louis website. Independent websites linked from
        our causes may offer a different accessibility experience. We have not completed a
        formal accessibility audit of Loved Like Louis.
      </p>
    </section>
  </SiteInfoPage>
</template>

<script lang="ts">
export default defineNuxtComponent({
  name: 'AccessibilityPage',
  head() {
    return {
      title: 'Accessibility | Loved Like Louis',
      meta: [{ name: 'description', content: 'Learn how Loved Like Louis supports keyboard navigation, smaller screens and image descriptions, and what our accessibility statement covers.' }],
    }
  },
})
</script>

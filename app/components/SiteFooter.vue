<template>
  <footer>
    <div class="site-width upper">
      <div class="identity">
        <NuxtLink class="footer-brand" to="/" aria-label="Loved Like Louis home">
          <BrandWordmark />
        </NuxtLink>
        <p>Sharing the work of people caring for children and families in their communities.</p>
      </div>
      <nav aria-label="Footer exploration">
        <h2>Explore</h2>
        <NuxtLink to="/">Home</NuxtLink>
        <NuxtLink to="/causes">Causes</NuxtLink>
        <NuxtLink to="/updates">Updates</NuxtLink>
        <NuxtLink to="/about">About</NuxtLink>
      </nav>
      <nav aria-label="Get involved">
        <h2>Get involved</h2>
        <NuxtLink to="/submit-a-cause">Submit a cause</NuxtLink>
      </nav>
    </div>
    <div class="site-width giving" :style="{ backgroundImage: 'url(' + baseURL + 'images/footer-line.svg)' }">
      Loved Like Louis shares independent initiatives and links to their own ways to give.<br>
      Please review each initiative and its donation link before contributing.
    </div>
    <div class="bottom">
      <div class="site-width bottom-inner">
        <span>© {{ year }} Loved Like Louis</span>
        <nav class="site-info" aria-label="Site information">
          <NuxtLink to="/privacy/">Privacy</NuxtLink>
          <NuxtLink to="/accessibility/">Accessibility</NuxtLink>
        </nav>
      </div>
    </div>
  </footer>
</template>

<script lang="ts">
export default defineComponent({
  name: 'SiteFooter',
  data() {
    return { baseURL: useRuntimeConfig().app.baseURL, year: new Date().getUTCFullYear() }
  },
})
</script>

<style scoped>
footer {
  background: var(--cream);
  font-size: var(--text-small);
}

.upper {
  display: grid;
  grid-template-columns: 2.5fr 1fr 1.4fr;
  padding-bottom: var(--section-space);
  gap: var(--space-5);
}

.footer-brand {
  display: block;
  position: relative;
  width: var(--wordmark-width);
  max-width: 100%;
  margin-top: -1.4em;
  text-decoration: none;
}

.identity p {
  max-width: 32ch;
  margin: var(--space-3) 0 0;
}

nav {
  display: grid;
  align-content: start;
  gap: var(--space-2);
  padding-top: var(--space-5);
}

nav h2 {
  margin: 0;
  font: inherit;
  text-transform: uppercase;
  font-weight: var(--weight-label);
}

nav a {
  min-block-size: 1.5rem;
}

nav a:not(:hover, :focus-visible) {
  text-decoration-color: transparent;
}

.giving {
  background-repeat: no-repeat;
  background-size: 100% 1px;
  padding-block: var(--space-4);
}

.bottom {
  background: var(--ink);
  color: var(--cream);
  padding-block: var(--space-4);
}

.bottom-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3) var(--space-5);
}

.site-info {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-4);
  padding: 0;
}

.site-info a { min-block-size: 1.5rem; }

.site-info a:not([aria-current="page"], :hover, :focus-visible) {
  text-decoration-color: transparent;
}

.site-info a:focus-visible {
  outline-color: var(--cream);
}

@media (max-width: 650px) {
  .upper {
    grid-template-columns: 1fr 1fr;
  }

  .identity {
    grid-column: 1 / -1;
  }

  nav {
    padding-top: 0;
  }
}
</style>

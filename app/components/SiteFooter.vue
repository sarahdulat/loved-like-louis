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
        <NuxtLink v-if="hasPublishedUpdates" to="/updates">Updates</NuxtLink>
        <NuxtLink to="/about">About</NuxtLink>
      </nav>
      <nav aria-label="Get involved">
        <h2>Get involved</h2>
        <NuxtLink to="/submit-a-cause">Submit a cause</NuxtLink>
        <ShareLinks path="/" title="Loved Like Louis" label="Share Loved Like Louis" opens-up class="footer-share" />
        <div class="footer-contact">
          <p>Questions, updates or corrections?</p>
          <div class="contact-email">
            <a :href="'mailto:' + contactEmail" @click="copyContactEmail">{{ contactEmail }}</a>
            <span class="contact-status" role="status">{{ contactStatus }}</span>
          </div>
        </div>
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
  setup() {
    return { hasPublishedUpdates: useHasPublishedUpdates() }
  },
  data() {
    return {
      baseURL: useRuntimeConfig().app.baseURL,
      year: new Date().getUTCFullYear(),
      contactEmail: 'hello@lovedlikelouis.org',
      contactStatus: '',
      contactStatusTimer: undefined as ReturnType<typeof setTimeout> | undefined,
      clipboardUnavailable: false,
    }
  },
  beforeUnmount() {
    clearTimeout(this.contactStatusTimer)
  },
  methods: {
    async copyContactEmail(event: MouseEvent) {
      if (this.clipboardUnavailable || !navigator.clipboard?.writeText) return
      event.preventDefault()
      clearTimeout(this.contactStatusTimer)
      this.contactStatus = ''
      try {
        await navigator.clipboard.writeText(this.contactEmail)
        this.contactStatus = 'Email copied'
        this.contactStatusTimer = setTimeout(() => { this.contactStatus = '' }, 3000)
      } catch {
        this.clipboardUnavailable = true
        this.contactStatus = 'Couldn’t copy. Select the address again to open your email app.'
      }
    },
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

nav > a:not(:hover, :focus-visible) {
  text-decoration-color: transparent;
}

.footer-share {
  --share-trigger-size: var(--text-small);
  --share-trigger-weight: 400;
  --share-trigger-height: 1.5rem;
}

.footer-contact { margin-top: var(--space-2); }
.footer-contact p { margin: 0 0 var(--space-1); }
.contact-email { position: relative; overflow-wrap: anywhere; }
.contact-email a { display: inline-block; }
.contact-status:not(:empty) {
  position: absolute;
  inset-block-end: calc(100% + var(--space-1));
  inset-inline-end: 0;
  z-index: 2;
  width: max-content;
  max-width: min(14rem, 85vw);
  padding: var(--space-2) var(--space-3);
  background: var(--ink);
  color: var(--paper);
}
.contact-status:empty { position: absolute; }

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

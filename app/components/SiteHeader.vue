<template>
  <header class="header">
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <div class="site-width bar">
      <NuxtLink class="brand" :class="{ 'brand--overlap': overlapHero }" to="/" aria-label="Loved Like Louis home">
        <BrandWordmark />
      </NuxtLink>
      <nav aria-label="Main navigation">
        <NuxtLink v-for="item in visibleNavigation" :key="item.path" :to="item.path" custom v-slot="{ href, navigate }">
          <a :href="href ?? undefined" :aria-current="currentState(item.path)" @click="navigate">
            {{ item.label }}
          </a>
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>

<script lang="ts">
export default defineComponent({
  name: 'SiteHeader',
  setup() {
    return { hasPublishedUpdates: useHasPublishedUpdates() }
  },
  props: {
    overlapHero: Boolean,
  },
  data() {
    return {
      navigation: [
        { path: '/', label: 'Home' },
        { path: '/causes', label: 'Causes' },
        { path: '/updates', label: 'Updates' },
        { path: '/about', label: 'About' },
        { path: '/submit-a-cause', label: 'Submit a cause' },
      ],
    }
  },
  computed: {
    visibleNavigation() {
      return this.navigation.filter(item => item.path !== '/updates' || this.hasPublishedUpdates)
    },
    currentPath(): string {
      return this.$route.path.replace(/\/+$/, '') || '/'
    },
  },
  methods: {
    currentState(path: string): 'page' | 'location' | undefined {
      if (this.currentPath === path) return 'page'
      if (path !== '/' && this.currentPath.startsWith(path + '/')) return 'location'
      return undefined
    },
  },
})
</script>

<style scoped>
.header {
  background: var(--paper);
  position: relative;
  z-index: 1;
}

.skip-link {
  position: absolute;
  inset-block-start: var(--space-2);
  inset-inline-start: var(--space-4);
  z-index: 2;
  transform: translateY(calc(-100% - var(--space-4)));
  padding: var(--space-2) var(--space-4);
  background: var(--paper);
}

.skip-link:focus {
  transform: none;
}

.bar {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  min-height: 5.5rem;
  padding-block: 0.875rem 0.25rem;
}

.brand {
  display: block;
  flex: none;
  width: var(--wordmark-width);
  text-decoration: none;
}

nav {
  margin-left: auto;
  display: flex;
  align-items: baseline;
  gap: var(--space-4);
  flex-wrap: wrap;
}

nav a {
  position: relative;
  text-transform: uppercase;
  font-size: var(--text-small);
  font-weight: var(--weight-label);
  display: inline-flex;
  align-items: center;
  min-block-size: 1.5rem;
  text-decoration: none;
}

nav a::after {
  content: '';
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  height: var(--action-stroke);
  background: var(--link-underline);
  transform: scaleX(0);
  pointer-events: none;
}
nav a:is(:hover, :focus-visible, [aria-current])::after {
  transform: scaleX(1);
}
@media (prefers-reduced-motion: no-preference) {
  nav a::after { transition: transform 200ms var(--rise-ease); }
}

@media (min-width: 761px) {

  .brand--overlap,
  .brand--overlap+nav {
    transform: translateY(1.25rem);
  }
}

@media (max-width: 650px) {
  .bar {
    display: grid;
    justify-items: center;
    justify-content: center;
    gap: 0.625rem;
    padding-block: 0.625rem 0.75rem;
  }

  nav {
    margin: 0;
    justify-content: center;
    gap: var(--space-3);
  }
}
</style>

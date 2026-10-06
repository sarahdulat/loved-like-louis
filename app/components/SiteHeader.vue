<template>
  <header class="header">
    <NuxtLink class="brand" to="/" aria-label="Loved Like Louis home">
      <span class="mark" aria-hidden="true">L</span>
      <span>Loved Like Louis</span>
    </NuxtLink>
    <nav aria-label="Main navigation">
      <a href="#stories">Stories</a>
      <a href="#updates">Updates</a>
    </nav>
  </header>
</template>

<script lang="ts">
export default defineComponent({
  name: 'SiteHeader',
})
</script>

<style scoped>
.header {
  width: min(1120px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 1.25rem 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  color: var(--ink);
  text-decoration: none;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.mark {
  width: 2.35rem;
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--leaf);
  color: white;
  font-style: italic;
}

nav {
  display: flex;
  gap: 1.25rem;
}

nav a {
  color: var(--muted);
  text-decoration: none;
  font-family: system-ui, sans-serif;
  font-size: 0.9rem;
}

nav a:hover {
  color: var(--leaf);
}
</style>

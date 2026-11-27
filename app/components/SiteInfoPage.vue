<template>
  <div>
    <SiteHeader />
    <main class="information">
      <h1>{{ title }}</h1>
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<script lang="ts">
export default defineComponent({
  name: 'SiteInfoPage',
  props: {
    title: { type: String, required: true },
  },
})
</script>

<style scoped>
.information {
  width: min(44rem, calc(100% - 2rem));
  margin-inline: auto;
  padding-block: var(--section-space) var(--space-7);
  overflow-wrap: break-word;
}

h1 { margin: 0 0 var(--space-4); }
:slotted(section) { margin-block-start: var(--space-5); }
.information :deep(h2) { margin: 0 0 var(--space-2); }
.information :deep(p) { margin: 0; }
</style>

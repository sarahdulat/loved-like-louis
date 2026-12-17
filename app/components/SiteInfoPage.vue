<template>
  <div>
    <SiteHeader overlap-hero />
    <main id="main-content" class="info-main" tabindex="-1">
      <div class="info-intro editorial-band">
        <div class="site-width" :class="{ 'info-intro-split': $slots.illustration }">
          <div>
            <p v-if="eyebrow" class="editorial-label">{{ eyebrow }}</p>
            <h1>{{ title }}</h1>
            <p class="info-description">{{ description }}</p>
          </div>
          <slot name="illustration" />
        </div>
      </div>
      <div v-if="$slots.default" class="editorial-band info-body" :class="{ 'editorial-band--ink': bodyOnInk }">
        <div class="site-width info-copy">
          <slot />
        </div>
      </div>
      <div v-if="$slots.actions" class="editorial-band info-actions">
        <div class="site-width">
          <slot name="actions" />
        </div>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>

<script lang="ts">
export default defineComponent({
  name: 'SiteInfoPage',
  props: {
    title: { type: String, required: true },
    description: { type: String, required: true },
    eyebrow: { type: String, default: '' },
    bodyOnInk: Boolean,
  },
})
</script>

<style scoped>
.info-main:has(> .info-actions) {
  display: flex;
  flex-direction: column;
}

.info-main:has(> .info-actions)>.info-intro {
  flex: 1;
}

.info-intro {
  background: var(--cream);
}

.info-intro-split {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: var(--space-6);
}

@media (max-width: 650px) {
  .info-intro-split {
    grid-template-columns: minmax(0, 1fr);
  }
}

.info-intro h1 {
  max-width: 22ch;
  margin: 0;
  font-size: var(--text-page-title);
  line-height: 1.13;
  text-wrap: balance;
}

.info-intro .editorial-label {
  margin-bottom: var(--space-3);
}

.info-description {
  max-width: 62ch;
  margin: var(--space-3) 0 0;
  font-size: var(--text-lead);
}

.info-copy {
  overflow-wrap: anywhere;
}

.info-copy :deep(h2) {
  margin: 0 0 var(--space-2);
}

.info-copy :deep(p) {
  max-width: 68ch;
  margin: 0;
}

.info-copy :slotted(section + section) {
  margin-top: var(--space-5);
  padding-top: var(--space-5);
  border-top: 1px solid var(--line);
}

.info-actions {
  background: var(--blue-light);
}
</style>

<template>
  <slot />
  <!-- Reveal the dark label with its fill, keeping contrast throughout the rise. -->
  <span class="fill" aria-hidden="true"><slot /></span>
</template>

<style scoped>
.fill {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: inherit;
  color: var(--filled-action-text);
  background: var(--button-outline);
  clip-path: ellipse(90% 150% at 50% var(--rise-center, 251%));
  pointer-events: none;
  user-select: none;
}
@media (prefers-reduced-motion: no-preference) {
  .fill { transition: clip-path calc(var(--button-rise-duration) * 1.25) var(--rise-ease); }
}
@media (forced-colors: active) {
  .fill { display: none; }
}
</style>

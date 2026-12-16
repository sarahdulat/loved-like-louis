<template>
  <div class="photo" :class="{ hillside: src.endsWith('/curtin-hillside.jpg') }">
    <img class="landscape" :src="src" :alt="alt" :loading="lazy ? 'lazy' : 'eager'"
      :fetchpriority="lazy ? 'auto' : 'high'">
    <div v-if="sun" class="sky">
      <RisingSun class="sun" />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ src: string; alt: string; sun?: boolean; lazy?: boolean }>()
</script>

<style scoped>
.photo { position: relative; overflow: hidden; }
.landscape { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center 48%; }
.photo:has(.sky) .landscape { object-position: center 44%; }
.sky {
  position: absolute;
  inset: 0;
  clip-path: polygon(0 0, 100% 0, 100% 39%, 86% 42%, 75% 44%, 68% 46%, 0 46%);
}
.sun {
  width: min(20%, 18vh);
  left: 79%;
  top: 43%;
  translate: -50% -65%;
}
/* Keep the photo and sun aligned to the hillside at every crop. */
.hillside {
  container-type: size;
  --focus-x: 35%;
  --focus-y: 77%;
}
.photo.hillside .landscape { object-position: var(--focus-x) var(--focus-y); }
.hillside .sky {
  width: max(100cqw, 133.333cqh);
  aspect-ratio: 4 / 3;
  inset: var(--focus-y) auto auto var(--focus-x);
  transform: translate(calc(-1 * var(--focus-x)), calc(-1 * var(--focus-y)));
  clip-path: polygon(0 0, 100% 0, 100% 74%, 68% 74%, 65% 74.4%, 62.5% 73.8%,
    61% 73.1%, 60.2% 71.8%, 59% 72.5%, 58% 71.6%, 56.7% 71.2%, 55% 70.1%,
    53% 70%, 51% 69.2%, 49% 67.6%, 0 65%);
}
.hillside .sun {
  width: min(15%, 55cqh);
  left: 61%;
  top: 72%;
  translate: -50% -58%;
}
@media (max-width: 650px) {
  .landscape { object-position: 62% center; }
}
</style>

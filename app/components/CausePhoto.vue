<template>
  <div class="photo">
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
@media (max-width: 650px) {
  .landscape { object-position: 62% center; }
}
</style>

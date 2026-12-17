<template>
  <div class="photo" :class="{ grounds: src.endsWith('/cliccs/grounds-1440.jpg') }">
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
/* Size the sun and the photo together so the mask follows the roof at every crop. */
.grounds { container-type: size; }
.grounds .landscape, .grounds .sky {
  position: absolute;
  inset: 0 auto auto 78%;
  width: max(133.333cqh, min(100cqw, 218cqh));
  max-width: none;
  height: auto;
  aspect-ratio: 4 / 3;
  transform: translateX(-78%);
}
.grounds .sky {
  clip-path: polygon(0 0, 100% 0, 100% 30%, 81% 16.8%, 71.4% 19%, 58% 31%, 0 31%);
}
.grounds .sun {
  width: 14%;
  left: 75%;
  top: 18.3%;
  translate: -50% -60%;
}
@container (aspect-ratio > 218 / 100) {
  .grounds .landscape, .grounds .sky {
    left: 100%;
    transform: translateX(-100%);
  }
  .grounds .landscape { mask-image: linear-gradient(to right, transparent, black 35%); }
}
@media (max-width: 650px) {
  .landscape { object-position: 62% center; }
}
</style>

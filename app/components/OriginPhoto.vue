<template>
  <div class="origin-media">
    <div class="origin-scene">
      <img class="origin-photo" :src="baseURL + 'images/v2/about-beach.jpg'"
        alt="A woman holding a child as they look out over the ocean" width="1440" height="2159"
        :loading="animated ? 'eager' : 'lazy'" :fetchpriority="animated ? 'high' : 'auto'">
      <div class="origin-sky" aria-hidden="true">
        <RisingSun class="origin-sun" :class="{ 'is-static': !animated }" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ animated?: boolean }>()
const baseURL = useRuntimeConfig().app.baseURL
</script>

<style scoped>
.origin-media {
  position: relative;
  overflow: hidden;
  container-type: size;
}

.origin-scene {
  position: absolute;
  inset-block-start: 62%;
  inset-inline-start: 50%;
  width: max(215cqw, 200cqh);
  aspect-ratio: 2 / 3;
  transform: translate(-54%, -62%);
}

.origin-photo {
  display: block;
  width: 100%;
  height: auto;
}

.origin-sky {
  position: absolute;
  inset: 0;
  /* Keep the sun behind the photo’s ocean horizon as the scene crops. */
  clip-path: inset(0 0 42% 0);
  pointer-events: none;
}

.origin-sun {
  inset-block-start: 52%;
  inset-inline-start: 62%;
  width: 11%;
}

.origin-sun.is-static {
  animation: none;
}

@container (max-aspect-ratio: 3 / 4) {
  .origin-sun {
    inset-block-start: 55%;
    inset-inline-start: 59%;
    width: 5.25%;
  }
}
</style>

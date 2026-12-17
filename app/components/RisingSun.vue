<template>
  <img class="rising-sun" :src="baseURL + 'images/sun.svg'" alt="" width="194" height="194" aria-hidden="true">
</template>

<script lang="ts">
export default defineComponent({
  data() {
    return { baseURL: useRuntimeConfig().app.baseURL }
  },
})
</script>

<style scoped>
.rising-sun {
  position: absolute;
  height: auto;
  pointer-events: none;
}

@media (prefers-reduced-motion: no-preference) {
  .rising-sun { animation: sun-rise 950ms ease-out both; }
}

@keyframes sun-rise {
  from { transform: translateY(24%); }
  to { transform: translateY(0); }
}
</style>

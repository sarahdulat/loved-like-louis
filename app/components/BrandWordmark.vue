<template>
  <span class="wordmark">
    <img :src="baseURL + 'images/sun.svg'" alt="">
    <span>loved like louis</span>
  </span>
</template>

<script lang="ts">
export default defineComponent({
  name: 'BrandWordmark',
  data() {
    return { baseURL: useRuntimeConfig().app.baseURL }
  },
})
</script>

<style scoped>
.wordmark { display: block; position: relative; width: 100%; aspect-ratio: 493 / 194; container-type: inline-size; }
.wordmark img { position: absolute; top: 0; right: 0; width: 39.35cqw; height: auto; }
.wordmark span { position: relative; display: block; padding-block-start: 11.41cqw; padding-inline-start: 0.6cqw; font: 400 13cqw/1.2 'Betania Patmos', cursive; white-space: nowrap; }
</style>

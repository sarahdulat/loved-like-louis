<template>
  <section class="card">
    <img :src="baseURL + 'images/' + icon" width="80" height="80" alt="">
    <h3>{{ title }}</h3>
    <ul>
      <li v-for="item in items" :key="item">
        <img class="check" :src="baseURL + 'images/check.svg'" alt="">
        <span>{{ item }}</span>
      </li>
    </ul>
  </section>
</template>

<script lang="ts">
import type { PropType } from 'vue'

export default defineComponent({
  name: 'OutreachCard',
  props: {
    title: { type: String, required: true },
    icon: { type: String, required: true },
    items: { type: Array as PropType<string[]>, required: true },
  },
  data() {
    return { baseURL: useRuntimeConfig().app.baseURL }
  },
})
</script>

<style scoped>
.card { padding: var(--space-5); background: var(--paper); border: 0.1875rem solid var(--blue); border-top-width: var(--space-3); border-radius: var(--radius); }
img { display: block; width: var(--space-7); height: auto; border-radius: 50%; }
h3 { font-size: var(--text-heading); margin: var(--space-3) 0 var(--space-4); }
ul { margin: 0; padding: 0; list-style: none; display: grid; gap: var(--space-3); }
li { display: grid; grid-template-columns: var(--space-5) 1fr; gap: var(--space-3); align-items: start; }
li .check { width: var(--space-5); }
</style>

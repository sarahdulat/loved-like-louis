<template>
  <ol class="steps" role="list" :style="{ '--step-count': steps.length }">
    <li v-for="(step, index) in steps" :key="step.title">
      <span class="step-number" aria-hidden="true">
        <img :src="baseURL + 'images/cause-submission-step.svg'" alt="">
        <span>{{ index + 1 }}</span>
      </span>
      <h3>{{ step.title }}</h3>
      <p v-if="step.description">{{ step.description }}</p>
    </li>
  </ol>
</template>

<script lang="ts">
import type { PropType } from 'vue'

type Step = { title: string; description?: string }

export default defineComponent({
  name: 'SpotlightSteps',
  props: {
    steps: { type: Array as PropType<Step[]>, required: true },
  },
  data() {
    return { baseURL: useRuntimeConfig().app.baseURL }
  },
})
</script>

<style scoped>
.steps {
  position: relative;
  display: grid;
  grid-template-columns: repeat(var(--step-count), minmax(0, 1fr));
  text-align: center;
  list-style: none;
  margin: var(--space-5) 0 0;
  padding: 0;
}
.steps::before {
  content: '';
  position: absolute;
  inset-inline: calc(50% / var(--step-count));
  top: calc(var(--space-6) / 2);
  height: 2px;
  background: url('~/assets/images/cause-submission-step-line.svg') center / 100% 100% no-repeat;
}
.steps li { padding-inline: var(--space-2); }
.step-number {
  position: relative;
  display: grid;
  place-items: center;
  width: var(--space-6);
  aspect-ratio: 1;
  margin: 0 auto var(--space-3);
  font: 750 1rem/1 var(--sans);
}
.step-number img { width: 100%; height: auto; }
.step-number span { position: absolute; inset: 0; display: grid; place-items: center; }
.steps h3 { margin: 0; text-wrap: balance; }
.steps p { margin: var(--space-2) 0 0; }

@media (max-width: 760px) {
  .steps { grid-template-columns: minmax(0, 1fr); gap: var(--space-4); text-align: left; }
  .steps::before { display: none; }
  .steps li { display: grid; grid-template-columns: var(--space-6) minmax(0, 1fr); column-gap: var(--space-3); align-items: center; padding: 0; }
  .step-number { margin: 0; }
  .steps p { grid-column: 2; margin-top: var(--space-1); }
}
</style>

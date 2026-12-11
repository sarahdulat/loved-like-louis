<template>
  <ol class="updates">
    <li v-for="update in updates" :key="update.path">
      <time v-if="update.date" :datetime="update.date">{{ formatDate(update.date) }}</time>
      <div>
        <p v-if="update.category" class="category">{{ update.category }}</p>
        <h3>
          <NuxtLink :to="update.path">{{ update.title }}</NuxtLink>
        </h3>
        <p>{{ update.description }}</p>
      </div>
    </li>
  </ol>
</template>

<script lang="ts">
import type { PropType } from 'vue'

interface UpdateSummary {
  path: string
  title: string
  description?: string
  date?: string
  category?: string
}

export default defineComponent({
  name: 'UpdateList',
  props: {
    updates: {
      type: Array as PropType<UpdateSummary[]>,
      default: () => [],
    },
  },
  methods: {
    formatDate(value: string): string {
      return new Intl.DateTimeFormat('en', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date(value))
    },
  },
})
</script>

<style scoped>
.updates {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--line);
}

li {
  display: grid;
  grid-template-columns: 8rem 1fr;
  gap: var(--space-4);
  padding: var(--space-4) 0;
  border-bottom: 1px solid var(--line);
}

time,
.category {
  color: var(--blue-darker);
  font: 700 var(--text-small)/1.4 var(--sans);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.category {
  margin: 0 0 var(--space-1);
}

h3 {
  margin: 0;
}

h3 a {
  color: inherit;
  text-decoration: none;
}

h3 a:hover {
  color: var(--blue-darker);
}

li div>p:last-child {
  margin: var(--space-2) 0 0;
  color: var(--muted);
}

@media (max-width: 620px) {
  li {
    grid-template-columns: 1fr;
    gap: var(--space-2);
  }
}
</style>

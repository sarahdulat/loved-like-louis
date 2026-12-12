<template>
  <ol class="updates-grid" role="list">
    <li v-for="update in updates" :key="update.path" class="update-card"
      :class="{ 'with-image': update.image }">
      <div v-if="update.image" class="update-media">
        <img :src="imageURL(update.image)" :alt="update.imageAlt || ''" loading="lazy">
        <p v-if="update.location" class="location">{{ update.location }}</p>
      </div>
      <div class="update-copy">
        <div class="update-meta">
          <span class="status">{{ update.causeSlug === 'welcome' ? 'Example update' : 'Update' }}</span>
          <time :datetime="update.date">{{ formatDate(update.date) }}</time>
        </div>
        <h3>{{ update.title }}</h3>
        <p v-if="!update.image && update.location" class="location">{{ update.location }}</p>
        <NuxtLink class="read-update" :to="updateDestination(update)" :aria-label="'Read the update: ' + update.title">
          <span>Read the update</span> <span class="arrow" aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </li>
  </ol>
</template>

<script lang="ts">
import type { PropType } from 'vue'
import { formatUpdateDate, updateDestination } from '~/utils/updates'
import type { UpdateSummary } from '~/utils/updates'

export default defineComponent({
  name: 'UpdateList',
  props: {
    updates: {
      type: Array as PropType<UpdateSummary[]>,
      default: () => [],
    },
  },
  data() {
    return { baseURL: useRuntimeConfig().app.baseURL }
  },
  methods: {
    formatDate: formatUpdateDate,
    updateDestination,
    imageURL(path: string) {
      return path.startsWith('/') && !path.startsWith('//') ? this.baseURL + path.slice(1) : path
    },
  },
})
</script>

<style scoped>
.updates-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5);
  margin: 0;
  padding: 0;
  list-style: none;
}

.update-card {
  display: grid;
  gap: var(--space-4);
  padding: var(--space-5) var(--space-4);
  background: var(--ink);
  color: var(--cream);
}

.with-image { grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); }

.update-media,
.update-copy {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  min-width: 0;
}

.update-media img {
  display: block;
  width: 100%;
  aspect-ratio: 215 / 181;
  object-fit: cover;
}

.update-meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-1) var(--space-3);
}

.update-meta,
.location {
  font: 700 var(--text-label)/1.3 var(--sans);
  text-transform: uppercase;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
}

.status::before {
  content: '';
  width: 0.65rem;
  height: 0.65rem;
  border-radius: 50%;
  background: var(--sun);
}

.location { margin: 0; }
.update-media .location { margin-top: auto; }
h3 { margin: 0; font-size: var(--text-subheading); overflow-wrap: anywhere; }

.read-update {
  align-self: flex-start;
  margin-top: auto;
  font: 750 var(--text-label)/1.35 var(--sans);
  text-decoration: none;
  text-transform: uppercase;
}
.read-update span:first-child {
  text-decoration: underline;
  text-decoration-color: var(--coral);
  text-decoration-thickness: 0.15em;
  text-underline-offset: 0.25em;
}
.read-update .arrow { margin-inline-start: var(--space-1); }
a.read-update:hover span:first-child { text-decoration-color: var(--coral-light); }
a.read-update:focus-visible { outline-color: var(--cream); }

@media (max-width: 760px) {
  .updates-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>

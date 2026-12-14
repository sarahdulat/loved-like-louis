<template>
  <div>
    <SiteHeader overlap-hero />
    <main id="main-content" tabindex="-1" class="causes-page">
      <div class="editorial-band causes-intro">
        <div class="site-width">
          <h1 class="editorial-heading">All causes</h1>
          <p>Browse grassroots causes helping children and families in their communities.</p>
        </div>
      </div>
      <div class="editorial-band">
        <div class="site-width">
          <ul v-if="causes.length" class="cause-list" role="list">
            <li v-for="cause in causes" :key="cause.path">
              <CauseCard :cause="cause" />
            </li>
          </ul>
          <div v-else class="empty-state">
            <p>We haven’t published our first cause yet.</p>
            <CauseCard v-if="sampleCause" :cause="sampleCause" example />
          </div>
        </div>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>

<script lang="ts">
import type { CauseSummary } from '~/components/CauseCard.vue'

export default defineNuxtComponent({
  name: 'CausesPage',
  async asyncData() {
    const causes = await queryCollection('causes')
      .order('date', 'DESC').order('path', 'ASC')
      .select('path', 'title', 'description', 'location', 'image', 'imageAlt')
      .all()

    return {
      causes: causes.filter(cause => cause.path !== '/causes/welcome'),
      sampleCause: causes.find(cause => cause.path === '/causes/welcome') ?? null,
    }
  },
  head() {
    return { title: 'All causes | Loved Like Louis' }
  },
  data() {
    return {
      causes: [] as CauseSummary[],
      sampleCause: null as CauseSummary | null,
    }
  },
})
</script>

<style scoped>
.causes-page {
  background: var(--ink);
}

.causes-intro {
  background: var(--cream);
}

.causes-intro p {
  max-width: 60ch;
  margin: var(--space-3) 0 0;
  font-size: var(--text-lead);
}

.cause-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5);
  margin: 0;
  padding: 0;
  list-style: none;
}

.empty-state {
  max-width: 29rem;
}

.empty-state>p {
  margin: 0 0 var(--space-4);
  color: var(--cream);
}

@media (max-width: 650px) {
  .cause-list {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>

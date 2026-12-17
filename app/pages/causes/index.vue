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
          <p v-if="!causes.length" class="empty-state">We haven’t published our first cause yet.</p>
          <ul class="cause-list" role="list">
            <li v-for="cause in causes" :key="cause.path">
              <CauseCard :cause="cause" />
            </li>
            <li v-if="causes.length < 3" class="submit-card">
              <h2>Know a cause we should feature?</h2>
              <p>Tell us about grassroots work that helps children and families. You can submit your own work or someone else’s.</p>
              <NuxtLink class="primary-action" to="/submit-a-cause">
                Submit a cause <span aria-hidden="true">→</span>
              </NuxtLink>
            </li>
          </ul>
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
      .select('path', 'title', 'headline', 'description', 'location', 'image', 'imageAlt', 'risingSun')
      .all()

    return { causes }
  },
  head() {
    return {
      title: 'All causes | Loved Like Louis',
      meta: [{ name: 'description', content: 'Explore the causes featured on Loved Like Louis. Find out what each team needs most and how to get in touch, donate or volunteer.' }],
    }
  },
  data() {
    return {
      causes: [] as CauseSummary[],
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
  margin: 0 0 var(--space-4);
  color: var(--cream);
}

.cause-list > li:not(:first-child) :deep(.rising-sun) {
  animation: none;
}

.submit-card {
  display: grid;
  align-content: center;
  justify-items: start;
  gap: var(--space-3);
  padding: var(--space-5);
  background: var(--blue-light);
}

.submit-card h2,
.submit-card p {
  margin: 0;
}

.submit-card p {
  max-width: 35ch;
}

@media (max-width: 650px) {
  .cause-list {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>

<template>
  <div>
    <SiteHeader />
    <main class="updates-archive">
      <div class="site-width">
        <h1>Updates</h1>
        <UpdateList v-if="updates.length" :updates="updates" />
        <p v-else>There are no updates yet.</p>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>

<script lang="ts">
import { queryListedUpdates } from '~/utils/updates'
import type { UpdateSummary } from '~/utils/updates'

export default defineNuxtComponent({
  name: 'UpdatesPage',
  async asyncData() {
    return { updates: await queryListedUpdates() }
  },
  head() {
    return { title: 'Updates | Loved Like Louis' }
  },
  data() {
    return { updates: [] as UpdateSummary[] }
  },
})
</script>

<style scoped>
.updates-archive {
  background: var(--cream);
  padding-block: var(--section-space);
}

h1 {
  margin: 0 0 var(--space-5);
}
</style>

<template>
  <div>
    <SiteHeader overlap-hero />
    <main id="main-content" tabindex="-1" class="updates-archive">
      <div class="editorial-band updates-intro">
        <div class="site-width">
          <h1 class="editorial-heading">Updates</h1>
          <p>See what happened next for the causes we’ve featured.</p>
        </div>
      </div>
      <div class="editorial-band editorial-band--ink">
        <div class="site-width">
          <UpdateList v-if="updates.length" :updates="updates" heading-tag="h2" />
          <p v-else>There are no updates yet.</p>
        </div>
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
  created() {
    useHead(() => ({
      title: 'Updates | Loved Like Louis',
      meta: [
        { name: 'description', content: 'Follow up with the people behind featured causes. Read what’s changed for the children and families they support and what they’re working on next.' },
        ...(this.updates.length ? [] : [{ name: 'robots', content: 'noindex' }]),
      ],
    }))
  },
  data() {
    return { updates: [] as UpdateSummary[] }
  },
})
</script>

<style scoped>
.updates-archive { background: var(--ink); }
.updates-intro { background: var(--cream); }

.updates-intro p {
  max-width: 60ch;
  margin: var(--space-3) 0 0;
  font-size: var(--text-lead);
}
</style>

<template>
  <div v-if="ready && (settings || (!choice && !onPrivacyPage))"
    :class="settings ? 'settings' : 'notice'" role="region" aria-label="Analytics preferences">
    <p v-if="!settings">
      May we use Google Analytics cookies to see which pages people visit?
      <NuxtLink to="/privacy/#analytics">Privacy details</NuxtLink>
    </p>
    <p v-else role="status">Analytics {{ choice === 'allow' ? 'on' : 'off' }}</p>
    <div class="choices">
      <button v-if="choice !== 'allow'" type="button" @click="choose('allow')">Allow analytics</button>
      <button v-if="choice !== 'decline'" type="button" @click="choose('decline')">
        {{ choice === 'allow' ? 'Turn off analytics' : 'Decline' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
type Choice = 'allow' | 'decline'
const props = defineProps<{ settings?: boolean }>()
const route = useRoute()
const onPrivacyPage = computed(() => route.path.replace(/\/$/, '') === '/privacy')
const key = 'lll-analytics'
const choice = useState<Choice | null>(key, () => null)
const ready = ref(false)

function choose(value: Choice) {
  choice.value = value
  try {
    localStorage.setItem(key, value)
  } catch {
    // Keep the choice for this visit when browser storage is unavailable.
  }
}

onMounted(() => {
  ready.value = true
  // Only the site-wide instance manages the tag and cross-tab changes.
  if (props.settings) return
  try {
    const saved = localStorage.getItem(key)
    if (saved === 'allow' || saved === 'decline') choice.value = saved
  } catch {
    // No stored permission. Wait for an explicit choice.
  }
  window.addEventListener('storage', syncChoice)
})

function syncChoice(event: StorageEvent) {
  if (event.key === key || event.key === null) {
    choice.value = event.newValue === 'allow' || event.newValue === 'decline' ? event.newValue : null
  }
}

onUnmounted(() => window.removeEventListener('storage', syncChoice))

if (import.meta.client && !import.meta.dev && !props.settings &&
    ['lovedlikelouis.org', 'www.lovedlikelouis.org'].includes(location.hostname)) {
  const google = window as Window & {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    'ga-disable-G-9TYSMWRX20'?: boolean
  }
  let loaded = false
  watch(choice, (value) => {
    const allowed = value === 'allow'
    // Disable the GA4 destination immediately, including in other open tabs.
    google['ga-disable-G-9TYSMWRX20'] = !allowed
    if (loaded) {
      google.gtag?.('consent', 'update', { analytics_storage: allowed ? 'granted' : 'denied' })
      return
    }
    if (!allowed) return
    loaded = true
    const layer = google.dataLayer ??= []
    google.gtag = function () { layer.push(arguments) }
    google.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    })
    google.gtag('js', new Date())
    layer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-P2MX8H59'
    document.head.appendChild(script)
  }, { immediate: true })
}
</script>

<style scoped>
.notice, .settings, .choices {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}
.notice {
  position: fixed;
  z-index: 10;
  inset-inline: var(--space-4);
  bottom: var(--space-4);
  margin-inline: auto;
  max-width: 50rem;
  padding: var(--space-4);
  background: var(--cream);
  border: 1px solid var(--ink);
  box-shadow: 0 4px 20px rgb(44 57 66 / 12%);
}
.notice p { flex: 1 1 18rem; margin: 0; }
.settings { margin-top: var(--space-4); }
.choices { gap: var(--space-2); }
button {
  padding: var(--space-2) var(--space-3);
  min-height: 2.75rem;
  border: var(--action-stroke) solid var(--blue);
  background: transparent;
  color: var(--ink);
  font-weight: var(--weight-action);
  cursor: pointer;
}
button:is(:hover, :focus-visible) { background: var(--blue-light); }
</style>

<template>
  <div class="share-links">
    <div ref="control" class="share-control" :class="{ 'share-control--up': opensUp }"
      @keydown.esc="closeMenuAndRestoreFocus" @focusout="closeOnFocusOut">
      <button v-if="interactive" ref="trigger" class="share-trigger editorial-link" type="button"
        :aria-expanded="Boolean(shareURL)" :aria-controls="shareURL ? menuId : undefined" @click="toggleMenu">
        {{ label }}
        <img v-if="showIcon" :src="shareIcon" alt="">
      </button>
      <a v-else :href="emailHref" class="share-trigger editorial-link" :aria-label="label + ' by email'">
        {{ label }}
      </a>
      <div v-if="shareURL" :id="menuId" class="share-menu">
        <button type="button" @click="copyLink">
          <img :src="optionIconBase + 'copy.svg'" alt="" width="16" height="16">
          Copy link
        </button>
        <a v-for="option in shareOptions" :key="option.label" :href="option.href"
          :target="option.external ? '_blank' : undefined"
          :rel="option.external ? 'noopener noreferrer' : undefined">
          <img :src="optionIconBase + option.icon + '.svg'" alt="" width="16" height="16">
          {{ option.label }}
        </a>
      </div>
    </div>
    <p v-if="shareMessage" class="share-message" role="status">{{ shareMessage }}</p>
    <label v-if="manualShareURL" class="share-field">
      Link to share
      <input :value="manualShareURL" readonly @focus="selectShareURL">
    </label>
  </div>
</template>

<script lang="ts">
export default defineComponent({
  name: 'ShareLinks',
  props: {
    path: { type: String, required: true },
    title: { type: String, required: true },
    label: { type: String, default: 'Share' },
    opensUp: Boolean,
    showIcon: Boolean,
  },
  setup() {
    const config = useRuntimeConfig()
    return {
      menuId: useId(),
      shareIcon: config.app.baseURL + 'images/featured-cause/share.svg',
      optionIconBase: config.app.baseURL + 'images/share/',
      siteOrigin: config.public.siteOrigin || useRequestURL().origin,
    }
  },
  data() {
    return {
      interactive: false,
      shareURL: '',
      shareMessage: '',
      manualShareURL: '',
    }
  },
  mounted() {
    this.interactive = true
    document.addEventListener('pointerdown', this.closeOnOutsidePointer, true)
  },
  beforeUnmount() {
    document.removeEventListener('pointerdown', this.closeOnOutsidePointer, true)
  },
  computed: {
    shareHref() {
      return new URL(this.$router.resolve(this.path).href, this.siteOrigin).href
    },
    emailHref() {
      return `mailto:?subject=${encodeURIComponent(this.title)}&body=${encodeURIComponent(this.shareHref)}`
    },
    shareOptions() {
      const url = encodeURIComponent(this.shareURL)
      const title = encodeURIComponent(this.title)
      const text = encodeURIComponent(this.title + ' ' + this.shareURL)
      return [
        { label: 'Email', icon: 'email', href: this.emailHref, external: false },
        { label: 'Facebook', icon: 'facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${url}`, external: true },
        { label: 'Threads', icon: 'threads', href: `https://www.threads.com/intent/post?text=${text}`, external: true },
        { label: 'WhatsApp', icon: 'whatsapp', href: `https://wa.me/?text=${text}`, external: true },
        { label: 'X', icon: 'x', href: `https://twitter.com/intent/tweet?text=${title}&url=${url}`, external: true },
      ]
    },
  },
  methods: {
    toggleMenu() {
      this.shareURL = this.shareURL ? '' : this.shareHref
      this.shareMessage = ''
      this.manualShareURL = ''
    },
    closeMenuAndRestoreFocus() {
      if (!this.shareURL) return
      this.shareURL = ''
      const trigger = this.$refs.trigger
      if (trigger instanceof HTMLButtonElement) trigger.focus()
    },
    closeOnFocusOut(event: FocusEvent) {
      if (event.currentTarget instanceof HTMLElement && event.relatedTarget instanceof Node
        && !event.currentTarget.contains(event.relatedTarget)) {
        this.shareURL = ''
      }
    },
    closeOnOutsidePointer(event: PointerEvent) {
      if (!this.shareURL) return
      const control = this.$refs.control
      if (control instanceof HTMLElement && event.target instanceof Node && !control.contains(event.target)) {
        this.shareURL = ''
      }
    },
    async copyLink() {
      const url = this.shareURL
      this.closeMenuAndRestoreFocus()
      try {
        await navigator.clipboard.writeText(url)
        this.shareMessage = 'Link copied.'
      } catch {
        this.manualShareURL = url
        this.shareMessage = 'Copy the link below.'
      }
    },
    selectShareURL(event: FocusEvent) {
      if (event.target instanceof HTMLInputElement) event.target.select()
    },
  },
})
</script>

<style scoped>
.share-links { min-width: 0; max-width: 100%; }
.share-control { position: relative; width: fit-content; }
.share-trigger {
  min-height: var(--share-trigger-height, 2.75rem);
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: var(--share-trigger-size, 1rem);
  font-weight: var(--share-trigger-weight, var(--weight-action));
  line-height: 1.4;
  text-align: start;
  cursor: pointer;
}
.share-trigger:not(:hover, :focus-visible) { text-decoration-color: transparent; }
.share-trigger:has(img) {
  padding-inline: var(--space-3);
  background: var(--blue-light);
  text-decoration: none;
}
.share-trigger:has(img):is(:hover, :focus-visible, [aria-expanded="true"]) {
  background: color-mix(in srgb, var(--blue-light) 65%, var(--paper));
}
@media (prefers-reduced-motion: no-preference) {
  .share-trigger:has(img) { transition: background-color 160ms ease-out; }
}
.share-trigger img { width: 1.125rem; height: auto; }
.share-menu {
  position: absolute;
  z-index: 2;
  inset-block-start: calc(100% + var(--space-1));
  inset-inline-start: 0;
  display: grid;
  width: max-content;
  min-width: 9rem;
  max-width: min(14rem, 68vw);
  border: 1px solid var(--blue-border);
  background: var(--paper);
}
.share-control--up .share-menu {
  inset-block: auto calc(100% + var(--space-1));
  inset-inline: auto 0;
}
.share-menu > * {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border: 0;
  background: transparent;
  color: inherit;
  font-size: var(--text-small);
  font-weight: var(--weight-label);
  text-align: start;
  text-decoration: none;
  cursor: pointer;
}
.share-menu img { display: block; flex: none; }
.share-menu > :is(:hover, :focus-visible) { background: var(--blue-light); }
.share-message, .share-field { margin-block: var(--space-2) 0; font-size: var(--text-small); }
.share-field { display: block; }
.share-field input { display: block; width: 100%; padding: var(--space-2); }
</style>

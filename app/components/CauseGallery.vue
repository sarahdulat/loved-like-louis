<template>
  <section class="site-width gallery" aria-label="Photo gallery">
    <div class="photos">
      <figure v-for="(photo, index) in photos" :key="photo.src">
        <button type="button" aria-haspopup="dialog" :aria-label="'Enlarge photo: ' + photo.alt" @click="openPhoto(index)">
          <img :src="url(photo.thumbnail || photo.src)" :alt="photo.alt" loading="lazy">
          <span aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <circle cx="10" cy="10" r="7.5" />
              <path d="M15.5 15.5 22 22M7 10h6M10 7v6" />
            </svg>
          </span>
        </button>
        <figcaption v-if="photo.caption || photo.credit">
          {{ photo.caption }}
          <small v-if="photo.credit">Photo credit: {{ photo.credit }}</small>
        </figcaption>
      </figure>
    </div>
    <p v-if="credit" class="credit">Photo credit: {{ credit }}</p>

    <dialog ref="viewer" aria-label="Photo gallery" @click.self="viewer?.close()" @close="active = null"
      @keydown.left.prevent="move(-1)" @keydown.right.prevent="move(1)">
      <div v-if="current" class="viewer-content">
        <div class="controls">
          <span aria-live="polite" aria-atomic="true">{{ (active ?? 0) + 1 }} / {{ photos.length }} · {{ current.caption || current.alt }}</span>
          <button type="button" aria-label="Close gallery" autofocus @click="viewer?.close()">×</button>
        </div>
        <img :key="current.src" :src="url(current.src)" :alt="current.alt" @touchstart.passive="startSwipe"
          @touchend.passive="endSwipe" @touchcancel="start = undefined">
        <div class="controls">
          <button v-if="photos.length > 1" type="button" aria-label="Previous photo" @click="move(-1)">←</button>
          <small v-if="current.credit || credit">Photo credit: {{ current.credit || credit }}</small>
          <button v-if="photos.length > 1" type="button" aria-label="Next photo" @click="move(1)">→</button>
        </div>
      </div>
    </dialog>
  </section>
</template>

<script setup lang="ts">
import type { Collections } from '@nuxt/content'

const props = defineProps<{ photos: NonNullable<Collections['causes']['gallery']>; credit?: string }>()
const base = useRuntimeConfig().app.baseURL
const url = (src: string) => base + src.slice(1)
const viewer = ref<HTMLDialogElement>()
const active = ref<number | null>(null)
const current = computed(() => active.value === null ? undefined : props.photos[active.value])

async function openPhoto(index: number) {
  active.value = index
  await nextTick()
  viewer.value?.showModal()
}

function move(step: number) {
  const count = props.photos.length
  if (active.value !== null && count) active.value = (active.value + step + count) % count
}

let start: Touch | undefined
function startSwipe(event: TouchEvent) {
  start = event.touches.length === 1 ? event.touches[0] : undefined
}

function endSwipe(event: TouchEvent) {
  const end = event.changedTouches[0]
  if (!start || !end) return
  const dx = end.clientX - start.clientX
  const dy = end.clientY - start.clientY
  start = undefined
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1)
}
</script>

<style scoped>
.gallery { padding-bottom: var(--section-space); }
.photos {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
}
figure { margin: 0; }
button { border: 0; padding: 0; cursor: pointer; background: transparent; color: inherit; }
figure button { position: relative; display: block; width: 100%; cursor: zoom-in; }
figure img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
figure span {
  position: absolute;
  right: 0;
  bottom: 0;
  display: grid;
  padding: 0.5rem;
  background: var(--cream);
}
figure button:is(:hover, :focus-visible) span { background: var(--blue-light); }
figcaption { margin-top: var(--space-2); font-weight: var(--weight-label); }
small { display: block; font-size: var(--text-small); }
.credit { margin: var(--space-4) 0 0; color: var(--muted); font-size: var(--text-small); }
dialog {
  width: min(94vw, 64rem);
  max-width: none;
  max-height: 96dvh;
  padding: 0;
  border: 0;
  background: var(--ink);
  color: var(--cream);
}
dialog::backdrop { background: rgb(0 18 24 / 85%); }
:global(html:has(.gallery dialog[open])) { overflow: hidden; }
.viewer-content img {
  display: block;
  width: 100%;
  max-height: 68dvh;
  object-fit: contain;
  touch-action: pan-y pinch-zoom;
}
.controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
}
.controls small { margin-inline: auto; text-align: center; }
.controls button { flex: none; width: 2.75rem; height: 2.75rem; font-size: 1.65rem; }
.controls button:is(:hover, :focus-visible) { background: var(--blue-light); color: var(--ink); outline-color: var(--cream); }
@media (min-width: 651px) {
  .photos:has(figure:nth-child(4):last-child) { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@media (max-width: 650px) {
  .photos {
    grid-template-columns: none;
    grid-auto-flow: column;
    grid-auto-columns: 86%;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    padding-block: var(--space-2);
  }
  figure { scroll-snap-align: start; }
  figure:only-child { grid-column: span 1; }
  .photos:has(figure:only-child) { grid-auto-columns: 100%; }
  figure button:focus-visible { outline-offset: -4px; outline-color: var(--paper); }
}
</style>

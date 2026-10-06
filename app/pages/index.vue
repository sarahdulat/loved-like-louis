<template>
  <div>
    <SiteHeader />
    <main>
      <section class="hero">
        <p class="kicker">Remembering what matters</p>
        <h1>A life loved deeply,<br>shared generously.</h1>
        <p class="intro">A gentle home for the stories, small moments, and lasting impact that keep Louis close.</p>
        <a class="button" href="#stories">Explore the stories</a>
      </section>

      <section id="stories" class="section">
        <div class="section-heading">
          <div>
            <p class="kicker">From the heart</p>
            <h2>Latest stories</h2>
          </div>
          <p>Memories gathered from the people whose lives Louis touched.</p>
        </div>
        <div v-if="stories.length" class="story-grid">
          <StoryCard v-for="story in stories" :key="story.path" :story="story" />
        </div>
        <p v-else class="empty">Add a Markdown file to <code>content/stories</code> to publish a story.</p>
      </section>

      <section id="updates" class="section updates-section">
        <div class="section-heading">
          <div>
            <p class="kicker">Stay connected</p>
            <h2>Recent updates</h2>
          </div>
        </div>
        <UpdateList v-if="updates.length" :updates="updates" />
        <p v-else class="empty">Add a Markdown file to <code>content/updates</code> to publish an update.</p>
      </section>
    </main>
    <footer>Made with care for Louis.</footer>
  </div>
</template>

<script lang="ts">
interface ContentResponse {
  stories: Array<{
    path: string
    title: string
    description?: string
    date?: string
    image?: string
    imageAlt?: string
  }>
  updates: Array<{
    path: string
    title: string
    description?: string
    date?: string
    category?: string
  }>
}

export default defineNuxtComponent({
  name: 'HomePage',
  async asyncData(): Promise<ContentResponse> {
    const [stories, updates] = await Promise.all([
      queryCollection('stories')
        .order('date', 'DESC')
        .select('path', 'title', 'description', 'date', 'image', 'imageAlt')
        .all(),
      queryCollection('updates')
        .order('date', 'DESC')
        .select('path', 'title', 'description', 'date', 'category')
        .all(),
    ])

    return { stories, updates }
  },
  data(): ContentResponse {
    return {
      stories: [],
      updates: [],
    }
  },
})
</script>

<style scoped>
main {
  overflow: hidden;
}

.hero,
.section {
  width: min(1120px, calc(100% - 2rem));
  margin: 0 auto;
}

.hero {
  min-height: 70vh;
  padding: clamp(5rem, 12vw, 9rem) 0;
}

.kicker {
  margin: 0 0 1rem;
  color: var(--leaf);
  font: 700 0.75rem/1.2 system-ui, sans-serif;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

h1 {
  max-width: 850px;
  margin: 0;
  font-size: clamp(3rem, 8vw, 6.8rem);
  font-weight: 500;
  line-height: 0.98;
  letter-spacing: -0.055em;
}

.intro {
  max-width: 570px;
  margin: 2rem 0;
  color: var(--muted);
  font-size: 1.2rem;
  line-height: 1.7;
}

.button {
  display: inline-block;
  padding: 0.9rem 1.25rem;
  border-radius: 999px;
  background: var(--leaf);
  color: white;
  font-family: system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;
}

.section {
  padding: 5rem 0;
}

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 2rem;
}

.section-heading h2 {
  margin: 0;
  font-size: clamp(2.3rem, 5vw, 4rem);
  font-weight: 500;
  letter-spacing: -0.04em;
}

.section-heading > p {
  max-width: 390px;
  color: var(--muted);
  line-height: 1.6;
}

.story-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.updates-section {
  max-width: 900px;
}

.empty {
  padding: 2rem;
  border: 1px dashed var(--line);
  border-radius: 1rem;
  color: var(--muted);
  text-align: center;
}

footer {
  margin-top: 3rem;
  padding: 3rem 1rem;
  background: var(--ink);
  color: var(--sage);
  text-align: center;
}

@media (max-width: 820px) {
  .story-grid {
    grid-template-columns: 1fr;
  }

  .section-heading {
    display: block;
  }
}
</style>

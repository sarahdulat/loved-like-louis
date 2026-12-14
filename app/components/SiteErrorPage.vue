<template>
  <SiteInfoPage :title="title" :description="description">
    <template v-if="notFound" #illustration>
      <div class="lost-sun" aria-hidden="true">
        <span>4</span>
        <img :src="homeURL + 'images/sun.svg'" alt="">
        <span>4</span>
      </div>
    </template>
    <template #actions>
      <a class="editorial-link" :href="homeURL">
        <span>Back to home&nbsp;<span aria-hidden="true">→</span></span>
      </a>
    </template>
  </SiteInfoPage>
</template>

<script lang="ts">
const notFoundTitle = 'Page not found'
const errorTitle = 'Something went wrong'

export default defineComponent({
  name: 'SiteErrorPage',
  props: {
    notFound: Boolean,
  },
  data() {
    return { homeURL: useRuntimeConfig().app.baseURL }
  },
  setup(props) {
    useHead(() => ({
      title: `${props.notFound ? notFoundTitle : errorTitle} | Loved Like Louis`,
      meta: [{ name: 'robots', content: 'noindex' }],
    }))
  },
  computed: {
    title(): string {
      return this.notFound ? notFoundTitle : errorTitle
    },
    description(): string {
      return this.notFound
        ? 'This page went looking for a little sunshine. Head home to see which cause is in the spotlight.'
        : 'We couldn’t load this page. You can return to the homepage and try again.'
    },
  },
})
</script>

<style scoped>
.lost-sun {
  container-type: inline-size;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--space-1);
  min-width: 0;
  padding: var(--space-5);
}
.lost-sun span {
  font: var(--weight-heading) clamp(2.75rem, 24cqw, 7rem)/1.15 var(--serif);
}
.lost-sun img {
  width: 26cqw;
  max-width: 7rem;
  height: auto;
}
</style>

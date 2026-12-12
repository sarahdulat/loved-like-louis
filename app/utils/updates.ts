import type { Collections } from '@nuxt/content'

export type UpdateSummary = Pick<Collections['updates'],
  'path' | 'title' | 'description' | 'date' | 'category' | 'image' | 'imageAlt' | 'location'>
  & { causeSlug: string }

const updateDateFormat = new Intl.DateTimeFormat('en', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatUpdateDate(value: string) {
  return updateDateFormat.format(new Date(value))
}

export function updateAnchor(path: string) {
  return 'update-' + path.split('/').pop()
}

export function updateDestination(update: UpdateSummary) {
  return { path: '/causes/' + update.causeSlug, hash: '#' + updateAnchor(update.path) }
}

export async function queryListedUpdates() {
  const [causes, updates] = await Promise.all([
    queryCollection('causes').select('path').all(),
    queryCollection('updates').order('date', 'DESC').order('path', 'ASC')
      .select('path', 'title', 'description', 'date', 'category', 'image', 'imageAlt', 'location', 'causeSlug').all(),
  ])
  const causePaths = new Set(causes.map(cause => cause.path))
  const linkedUpdates = updates.filter((update): update is UpdateSummary =>
    !!update.causeSlug && causePaths.has('/causes/' + update.causeSlug))
  const publishedUpdates = linkedUpdates.filter(update => update.causeSlug !== 'welcome')
  return publishedUpdates.length ? publishedUpdates : linkedUpdates
}

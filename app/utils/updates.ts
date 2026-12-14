import type { Collections } from '@nuxt/content'

export type UpdateSummary = Pick<Collections['updates'],
  'path' | 'title' | 'description' | 'date' | 'category' | 'image' | 'imageAlt' | 'location'>
  & { causeSlug: string; causeName?: string }

const updateDateFormat = new Intl.DateTimeFormat('en-GB', {
  month: 'short',
  day: '2-digit',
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
    queryCollection('causes').select('path', 'title', 'initiativeName').all(),
    queryCollection('updates').order('date', 'DESC').order('path', 'ASC')
      .select('path', 'title', 'description', 'date', 'category', 'image', 'imageAlt', 'location', 'causeSlug').all(),
  ])
  const causeNames = new Map(causes.map(cause => [cause.path, cause.initiativeName || cause.title]))
  const linkedUpdates = updates.flatMap(update => {
    if (!update.causeSlug) return []
    const causeName = causeNames.get('/causes/' + update.causeSlug)
    return causeName ? [{ ...update, causeSlug: update.causeSlug, causeName }] : []
  })
  const publishedUpdates = linkedUpdates.filter(update => update.causeSlug !== 'welcome')
  return publishedUpdates.length ? publishedUpdates : linkedUpdates
}

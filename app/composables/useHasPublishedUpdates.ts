import { queryListedUpdates } from '~/utils/updates'

export function useHasPublishedUpdates() {
  const { data } = useAsyncData('published-updates-availability', async () => ({
    hasUpdates: (await queryListedUpdates()).length > 0,
  }))

  return computed(() => data.value?.hasUpdates ?? false)
}

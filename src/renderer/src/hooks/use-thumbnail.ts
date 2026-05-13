import { useSyncExternalStore } from 'react'
import { getThumbnailSnapshot, subscribeToThumbnail } from '@renderer/services/thumbnail-cache'

export function useThumbnail(imageId: number) {
  return useSyncExternalStore(
    (listener) => subscribeToThumbnail(imageId, listener),
    () => getThumbnailSnapshot(imageId),
    () => getThumbnailSnapshot(imageId)
  )
}

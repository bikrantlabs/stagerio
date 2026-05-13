import generateThumbnailWorker from '@backend/workers/generate-thumbnail.worker?modulePath'
import { GenerateThumbnailWorkerResult } from '@backend/workers/generate-thumbnail.worker'
import { MAX_WORKERS } from '@lib/constants'
import { imageRepo } from '@backend/repositories/image.repo'
import {
  getThumbnailsByImageIds,
  insertThumbnails,
  ThumbnailInsert
} from '@backend/repositories/thumbnail.repo'
import { ImageMetadata, ThumbnailPayload } from '@shared/types/dto/gallery.types'
import Piscina from 'piscina'

const thumbnailPool = new Piscina({
  filename: generateThumbnailWorker,
  maxThreads: Math.max(1, MAX_WORKERS)
})

function uniqueIds(imageIds: number[]): number[] {
  return Array.from(new Set(imageIds.filter((id) => Number.isInteger(id) && id > 0)))
}

function toPayload(thumbnail: ThumbnailInsert): ThumbnailPayload {
  const data =
    thumbnail.data instanceof Uint8Array
      ? new Uint8Array(thumbnail.data)
      : new Uint8Array(Buffer.from(thumbnail.data))

  return {
    imageId: thumbnail.imageId,
    height: thumbnail.height,
    width: thumbnail.width,
    data
  }
}

export const galleryService = {
  async getImageMetadata(folderId: number): Promise<ImageMetadata[]> {
    return await imageRepo.getImageMetadata(folderId)
  },

  async getImage(imageId: number): Promise<ImageMetadata | null> {
    return await imageRepo.getImageById(imageId)
  },

  async ensureThumbnails(imageIds: number[]): Promise<ThumbnailPayload[]> {
    const ids = uniqueIds(imageIds)
    if (ids.length === 0) return []

    const existing = await getThumbnailsByImageIds(ids)
    const existingIds = new Set(existing.map((thumbnail) => thumbnail.imageId))
    const missingIds = ids.filter((id) => !existingIds.has(id))

    if (missingIds.length > 0) {
      const missingImages = await imageRepo.getImagesByIds(missingIds)
      const generated: GenerateThumbnailWorkerResult[] = await Promise.all(
        missingImages.map((image) => thumbnailPool.run(image))
      )

      const thumbnailsToInsert = generated
        .filter((thumbnail) => thumbnail.data && thumbnail.height && thumbnail.width)
        .map((thumbnail) => ({
          imageId: thumbnail.id,
          height: thumbnail.height!,
          width: thumbnail.width!,
          data: thumbnail.data!
        }))

      await insertThumbnails(thumbnailsToInsert)
    }

    const thumbnails = await getThumbnailsByImageIds(ids)
    return thumbnails.map(toPayload)
  }
}

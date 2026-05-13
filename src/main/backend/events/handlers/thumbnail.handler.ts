import { MAX_WORKERS } from '@lib/constants'
import { thumbnailEmitter } from '../thumbnail.event'
import Piscina from 'piscina'
import generateThumbnailWorker from '@backend/workers/generate-thumbnail.worker?modulePath'
import { GenerateThumbnailWorkerResult } from '@backend/workers/generate-thumbnail.worker'
import { insertThumbnails, ThumbnailInsert } from '@backend/repositories/thumbnail.repo'

const thumbnailPool = new Piscina({
  filename: generateThumbnailWorker,
  maxThreads: MAX_WORKERS
})

export function registerThumbnailEventHandlers() {
  thumbnailEmitter.on('thumbnails:generate', async (data) => {
    const results: GenerateThumbnailWorkerResult[] = await Promise.all(
      data.map((d) => thumbnailPool.run(d))
    )
    const mapped = results
      .map((res) => ({
        ...res,
        imageId: res.id
      }))
      .filter(
        (data) => data.height !== undefined || data.width !== undefined || data.data !== null
      ) as ThumbnailInsert[]

    await insertThumbnails(mapped)
  })
}

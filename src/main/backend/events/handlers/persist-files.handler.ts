import persistFilesWorker from '@backend/workers/persist-files.worker?modulePath'
import Piscina from 'piscina'
import { persistEmitter } from '../persist.event'
import { thumbnailEmitter } from '../thumbnail.event'
import { Image } from '@shared/types/entities/image'
import { MAX_THUMBNAIL_GENERATION } from '@lib/constants'
const pool = new Piscina({
  filename: persistFilesWorker,
  maxThreads: 1 // Just one worker for insert is fine
})

export function registerPersistFilesHandler() {
  persistEmitter.on('files:persist', async (files) => {
    try {
      const result: Image[] = await pool.run(files)

      console.log('Pool finished!', result)

      //   TODO: Emit event to generate thumbnail.
      thumbnailEmitter.emit('thumbnails:generate', result.slice(0, MAX_THUMBNAIL_GENERATION))
    } catch (error) {
      console.error('Error persisting files:', error)
    }
  })
}

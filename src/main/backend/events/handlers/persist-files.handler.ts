import persistFilesWorker from '@backend/workers/persist-files.worker?modulePath'
import Piscina from 'piscina'
import { persistEmitter } from '../persist.event'
const pool = new Piscina({
  filename: persistFilesWorker,
  maxThreads: 1 // Just one worker for insert is fine
})

export function registerPersistFilesHandler() {
  persistEmitter.on('files:persist', async (files) => {
    try {
      await pool.run(files)

      //   TODO: Emit event to generate thumbnail.
      //   thumbnailEmitter.emit('thumbnails:generate')
    } catch (error) {
      console.error('Error persisting files:', error)
    }
  })
}

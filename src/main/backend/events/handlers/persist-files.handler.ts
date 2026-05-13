import persistFilesWorker from '@backend/workers/persist-files.worker?modulePath'
import { BrowserWindow } from 'electron'
import Piscina from 'piscina'
import { persistEmitter } from '../persist.event'
const pool = new Piscina({
  filename: persistFilesWorker,
  maxThreads: 1 // Just one worker for insert is fine
})

export function registerPersistFilesHandler() {
  persistEmitter.on('files:persist', async (files) => {
    try {
      const persistedFiles = await pool.run(files)
      const folderId = files[0]?.folderId

      if (folderId) {
        const payload = {
          folderId,
          count: persistedFiles.length
        }

        persistEmitter.emit('files:persist:done', payload.folderId, payload.count)
        BrowserWindow.getAllWindows().forEach((window) => {
          window.webContents.send('gallery:metadata_imported', payload)
        })
      }
    } catch (error) {
      console.error('Error persisting files:', error)
    }
  })
}

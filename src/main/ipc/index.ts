import { registerDbIpc } from './db.ipc'
import { registerEditorIpc } from './editor.ipc'
import { registerFolderIpc } from './folder.ipc'
import { registerGalleryIpc } from './gallery.ipc'
import { protocol } from 'electron'
import fs from 'fs/promises'
import mime from 'mime-types'

export default function registerIpcHandlers() {
  registerFolderIpc()
  registerGalleryIpc()
  registerDbIpc()
  registerEditorIpc()
}

export function registerImageProtocol() {
  protocol.handle('app-image', async (request) => {
    try {
      const url = new URL(request.url)

      // hostname contains "C:"
      // pathname contains "/Users/..."

      const imagePath = decodeURIComponent(`${url.hostname}${url.pathname}`)

      const file = await fs.readFile(imagePath)

      const mimeType = mime.lookup(imagePath) || 'image/png'

      return new Response(file, {
        headers: {
          'Content-Type': mimeType
        }
      })
    } catch (e) {
      console.error(e)

      return new Response('Image not found', {
        status: 404
      })
    }
  })
}

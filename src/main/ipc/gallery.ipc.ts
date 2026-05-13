import { galleryService } from '@backend/services/gallery.service'
import { toApiError } from '@backend/utils/handle-error'
import { ipcMain } from 'electron'

export function registerGalleryIpc() {
  ipcMain.handle('gallery:get_image_metadata', async (_, folderId: number) => {
    try {
      const data = await galleryService.getImageMetadata(folderId)
      return {
        ok: true,
        data
      }
    } catch (e) {
      console.log(e)
      return {
        ok: false,
        error: toApiError(e)
      }
    }
  })

  ipcMain.handle('gallery:get_image', async (_, imageId: number) => {
    try {
      const data = await galleryService.getImage(imageId)
      return {
        ok: true,
        data
      }
    } catch (e) {
      console.log(e)
      return {
        ok: false,
        error: toApiError(e)
      }
    }
  })

  ipcMain.handle('gallery:ensure_thumbnails', async (_, imageIds: number[]) => {
    try {
      const data = await galleryService.ensureThumbnails(imageIds)
      return {
        ok: true,
        data
      }
    } catch (e) {
      console.log(e)
      return {
        ok: false,
        error: toApiError(e)
      }
    }
  })
}

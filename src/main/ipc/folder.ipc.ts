import { folderService } from '@backend/services/folder.service'
import { toApiError } from '@backend/utils/handle-error'
import { dialog, ipcMain } from 'electron'

export function registerFolderIpc() {
  ipcMain.handle('folder:select', async () => {
    try {
      const result = await dialog.showOpenDialog({
        properties: ['openDirectory'],
        title: 'Select Folder'
      })

      if (result.canceled) {
        return {
          ok: false,
          error: {
            message: 'Folder selection was canceled',
            code: 'FOLDER_SELECTION_CANCELED',
            status: 400
          }
        }
      }

      const selectedPath = result.filePaths[0]

      const data = await folderService.handleSelectedFolder(selectedPath)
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

  ipcMain.handle('folder:get_all_folders', async () => {
    try {
      console.log('Getting all watched folders')
      const data = await folderService.getAllFolders()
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
  ipcMain.handle('folder:get_all_folders_with_images', async () => {
    try {
      console.log('Getting all watched folders with images')
      const data = await folderService.getAllFoldersWithImages()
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
  ipcMain.handle('folder:get_images_for_folder', async (_, folderId: number) => {
    try {
      const data = await folderService.getImagesForFolder(folderId)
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

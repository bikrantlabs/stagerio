import { getWatchingFolders, handleSelectedFolder } from '@backend/services/folder.service'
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

      const data = await handleSelectedFolder(selectedPath)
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

  ipcMain.handle('folder:get_watching_folders', async () => {
    // Implement the logic to get watching folders
    try {
      const data = await getWatchingFolders()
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

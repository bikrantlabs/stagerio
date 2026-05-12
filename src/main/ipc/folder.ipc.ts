import { handleSelectedFolder } from '@backend/services/folder.service'
import { dialog, ipcMain } from 'electron'

export function registerFolderIpc() {
  ipcMain.handle('folder:select', async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openDirectory'],
      title: 'Select Folder'
    })

    if (result.canceled) {
      return null
    }

    const selectedPath = result.filePaths[0]

    return handleSelectedFolder(selectedPath)
  })
}

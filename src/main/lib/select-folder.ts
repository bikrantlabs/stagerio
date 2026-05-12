import { dialog, ipcMain } from 'electron'

ipcMain.handle('select-folder', async () => {
  const result = await dialog.showOpenDialog({
    properties: ['openDirectory'],
    title: 'Select a folder'
  })
  return result.canceled ? null : result.filePaths[0]
})

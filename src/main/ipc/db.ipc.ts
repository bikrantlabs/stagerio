import { clearDatabase } from '@/db/reset'
import { ipcMain } from 'electron'
export function registerDbIpc() {
  ipcMain.handle('db:reset', async () => {
    await clearDatabase()
  })
}

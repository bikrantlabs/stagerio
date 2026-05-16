import { editorService } from '@backend/services/editor.service'
import { toApiError } from '@backend/utils/handle-error'
import { ipcMain } from 'electron'
export function registerEditorIpc() {
  ipcMain.handle('editor:get_presets', async () => {
    try {
      const data = await editorService.getPresets()
      return {
        ok: true,
        data
      }
    } catch (e) {
      return {
        ok: false,
        error: toApiError(e)
      }
    }
  })
}

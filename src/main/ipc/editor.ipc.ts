import { editorService } from '@backend/services/editor.service'
import { toApiError } from '@backend/utils/handle-error'
import { ipcMain } from 'electron'
export function registerEditorIpc() {
  ipcMain.handle('editor:get_presets', async () => {
    try {
      const data = await editorService.getPresets()
      return { ok: true, data }
    } catch (e) {
      return { ok: false, error: toApiError(e) }
    }
  })

  ipcMain.handle('editor:get_solid_backgrounds', async () => {
    try {
      const data = await editorService.getSolidBackgrounds()
      return { ok: true, data }
    } catch (e) {
      return { ok: false, error: toApiError(e) }
    }
  })

  ipcMain.handle('editor:get_borders', async () => {
    try {
      const data = await editorService.getBorders()
      return { ok: true, data }
    } catch (e) {
      return { ok: false, error: toApiError(e) }
    }
  })

  ipcMain.handle('editor:get_shadows', async () => {
    try {
      const data = await editorService.getShadows()
      return { ok: true, data }
    } catch (e) {
      return { ok: false, error: toApiError(e) }
    }
  })

  ipcMain.handle('editor:export_image', async (_, dataUrl: string) => {
    try {
      console.log('IPC: Handling image export')
      await editorService.exportImage(dataUrl)
      return { ok: true }
    } catch (e) {
      console.log('Error exporting image', e)
      return { ok: false, error: toApiError(e) }
    }
  })
}

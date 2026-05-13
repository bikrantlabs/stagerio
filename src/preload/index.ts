import { electronAPI } from '@electron-toolkit/preload'
import { FolderData } from '@shared/types/dto/folder.types'
import { Result } from '@shared/types/result.types'
import { contextBridge, ipcRenderer } from 'electron'
import {} from './index'

export interface Api {
  selectFolder: () => Promise<Result<FolderData>>
  resetDb: () => Promise<void>
}
// Custom APIs for renderer
export const api: Api = {
  selectFolder: () => ipcRenderer.invoke('folder:select'),
  resetDb: () => ipcRenderer.invoke('db:reset')
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}

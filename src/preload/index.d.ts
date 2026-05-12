import { ElectronAPI } from '@electron-toolkit/preload'
import { FolderData } from '@shared/types/dto/folder.types'

declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      selectFolder: () => Promise<FolderData>
    }
  }
}

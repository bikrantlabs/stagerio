import { ElectronAPI } from '@electron-toolkit/preload'
import { HandleSelectedFolderDto } from '@shared/types/dto/folder.types'
import { Result } from '@shared/types/result.types'
declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      selectFolder: () => Promise<Result<HandleSelectedFolderDto>>
      resetDb: () => Promise<void>
    }
  }
}

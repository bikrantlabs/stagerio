import { ElectronAPI } from '@electron-toolkit/preload'
import { FolderData, HandleSelectedFolderDto } from '@shared/types/dto/folder.types'
import { Result } from '@shared/types/result.types'
declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      selectFolder: () => Promise<Result<HandleSelectedFolderDto>>
      getWatchingFolders: () => Promise<Result<FolderData[]>>
      resetDb: () => Promise<void>
    }
  }
}

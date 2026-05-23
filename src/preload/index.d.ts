import { ElectronAPI } from '@electron-toolkit/preload'
import {
  GalleryMetadataImportedPayload,
  ImageMetadata,
  ThumbnailPayload
} from '@shared/types/dto/gallery.types'
import { FolderData, HandleSelectedFolderDto } from '@shared/types/dto/folder.types'
import { FolderWithImage, ImageWithThumbnail } from '@shared/types/entities'
import { Result } from '@shared/types/result.types'
import { Preset, SolidBackground, Border, Shadow } from '@shared/types/editor-effects'
declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      selectFolder: () => Promise<Result<HandleSelectedFolderDto>>

      getAllFolders: () => Promise<Result<FolderData[]>>

      getImagesForFolder: (folderId: number) => Promise<Result<ImageWithThumbnail[]>>

      getPresets: () => Promise<Result<Preset[]>>

      exportImage: (dataUrl: string) => Promise<Result<void>>

      getSolidBackgrounds: () => Promise<Result<SolidBackground[]>>

      getBorders: () => Promise<Result<Border[]>>

      getShadows: () => Promise<Result<Shadow[]>>

      getAllFoldersWithImages: () => Promise<Result<FolderWithImage[]>>
      getImageMetadata: (folderId: number) => Promise<Result<ImageMetadata[]>>
      getImage: (imageId: number) => Promise<Result<ImageMetadata | null>>
      ensureThumbnails: (imageIds: number[]) => Promise<Result<ThumbnailPayload[]>>
      onGalleryMetadataImported: (
        callback: (payload: GalleryMetadataImportedPayload) => void
      ) => () => void
      resetDb: () => Promise<void>
    }
  }
}

import { ImageEntry } from './files.types'

export interface FolderData {
  id: number
  folderName: string
  folderPath: string
}

export interface HandleSelectedFolderDto {
  folderData: FolderData
  files: ImageEntry[]
  errors: {
    message: string
    code: string
  }[]
}

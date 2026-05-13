export interface ImageEntry {
  name: string
  path: string
  size: string
  birthDate: Date
  folderId: number
}

export interface ImageWithMetadata extends ImageEntry {
  height?: number
  width?: number
}

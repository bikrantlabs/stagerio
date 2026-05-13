export interface Image {
  id: number
  name: string
  path: string
  size: string
  birthDate: string
  folderId: number
  height: number | null
  width: number | null
}
export interface Thumbnail {
  id: number
  imageId: number
  height: number
  width: number
  data: Buffer
}

export interface Folder {
  id: number
  folderName: string
  folderPath: string
}

export interface FolderWithImage extends Folder {
  images: Image[]
}

export interface ImageWithThumbnail extends Image {
  thumbnail: Thumbnail | null
}

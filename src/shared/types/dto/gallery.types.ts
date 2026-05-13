import { Image } from '../entities'

export type ImageMetadata = Image

export type ThumbnailPayload = {
  imageId: number
  height: number
  width: number
  data: Uint8Array
}

export type GalleryMetadataImportedPayload = {
  folderId: number
  count: number
}

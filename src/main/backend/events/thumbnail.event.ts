import { Image } from '@shared/types/entities/image'
import { TypedEventEmitter } from './app-emitter'

type ThumbnailEvents = {
  'thumbnails:generate': [files: Image[]]
  'thumbnails:done': [folderId: string, count: number]
}

export const thumbnailEmitter = new TypedEventEmitter<ThumbnailEvents>()

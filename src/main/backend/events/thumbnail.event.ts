import { TypedEventEmitter } from './app-emitter'

// events/thumbnail.events.ts

export type ThumbnailGenerate = {
  path: string
}
type ThumbnailEvents = {
  'thumbnails:generate': [files: ThumbnailGenerate[]]
  'thumbnails:done': [folderId: string, count: number]
}

export const thumbnailEmitter = new TypedEventEmitter<ThumbnailEvents>()

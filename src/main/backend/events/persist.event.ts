// Persist images in database

import { ImageEntry } from '@shared/types/dto/files.types'
import { TypedEventEmitter } from './app-emitter'

type PersistEvents = {
  'files:persist': [files: ImageEntry[]]
  'files:persist:done': [folderId: string, count: number]
}

export const persistEmitter = new TypedEventEmitter<PersistEvents>()

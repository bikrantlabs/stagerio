import { registerPersistFilesHandler } from './handlers/persist-files.handler'
import { registerThumbnailEventHandlers } from './handlers/thumbnail.handler'

// Register Handlers here
export function registerEventHandlers() {
  registerPersistFilesHandler()
  registerThumbnailEventHandlers()
}

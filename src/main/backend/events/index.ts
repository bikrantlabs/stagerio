import { registerPersistFilesHandler } from './handlers/persist-files.handler'

// Register Handlers here
export function registerEventHandlers() {
  registerPersistFilesHandler()
}

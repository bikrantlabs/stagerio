import { registerDbIpc } from './db.ipc'
import { registerFolderIpc } from './folder.ipc'

export default function registerIpcHandlers() {
  registerFolderIpc()
  registerDbIpc()
}

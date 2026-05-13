import { selectFolder } from '@renderer/services/folder.service'
import { useFolderStore } from '@renderer/store/folder.store'

export const useHandleSelectFolder = () => {
  const addFolder = useFolderStore((state) => state.addFolder)
  const handleSelectFolder = async () => {
    const response = await selectFolder()

    if (!response.ok) {
      return
    }
    addFolder(response.data.folderData)
  }
  return { handleSelectFolder }
}

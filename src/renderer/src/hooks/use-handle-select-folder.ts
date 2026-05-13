import { selectFolder } from '@renderer/services/folder.service'
import { useFolderStore } from '@renderer/store/folder.store'

export const useHandleSelectFolder = () => {
  const replaceFolders = useFolderStore((state) => state.replaceFolders)
  const setActiveFolder = useFolderStore((state) => state.setActiveFolder)
  const handleSelectFolder = async () => {
    const response = await selectFolder()

    if (!response.ok) {
      window.alert(response.error.message)
      return
    }
    replaceFolders(response.data.folderData, response.data.replacedFolderIds)
    setActiveFolder(response.data.folderData)
  }
  return { handleSelectFolder }
}

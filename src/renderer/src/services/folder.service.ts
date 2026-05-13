export const selectFolder = () => {
  return window.api.selectFolder()
}

export const getAllFolders = () => {
  return window.api.getAllFolders()
}

export const getAllFoldersWithImages = () => {
  return window.api.getAllFoldersWithImages()
}

export const getImagesForFolder = (folderId: number) => {
  return window.api.getImagesForFolder(folderId)
}

export const getImageMetadata = (folderId: number) => {
  return window.api.getImageMetadata(folderId)
}

export const getImage = (imageId: number) => {
  return window.api.getImage(imageId)
}

export const ensureThumbnails = (imageIds: number[]) => {
  return window.api.ensureThumbnails(imageIds)
}

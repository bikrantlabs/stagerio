import { persistEmitter } from '@backend/events/persist.event'
import { folderRepo } from '@backend/repositories/folder.repo'
import { imageRepo } from '@backend/repositories/image.repo'
import { scanDirectory } from '@backend/utils/scan-directory'
import { FolderAlreadyExistsError, FolderAlreadyIncludedError } from '@shared/errors/app-error'
import { FolderData, HandleSelectedFolderDto } from '@shared/types/dto/folder.types'
import { Folder, FolderWithImage, ImageWithThumbnail } from '@shared/types/entities'
import path from 'path'

function normalizeFolderPath(folderPath: string): string {
  const resolved = path.resolve(folderPath)
  const normalized = process.platform === 'win32' ? resolved.toLowerCase() : resolved
  return normalized.replace(/[\\/]+$/, '')
}

function isPathInside(parentPath: string, childPath: string): boolean {
  const relativePath = path.relative(
    normalizeFolderPath(parentPath),
    normalizeFolderPath(childPath)
  )
  return Boolean(relativePath) && !relativePath.startsWith('..') && !path.isAbsolute(relativePath)
}

function findFolderOverlaps(folderPath: string, folders: Folder[]) {
  const normalizedFolderPath = normalizeFolderPath(folderPath)
  const exactFolder = folders.find(
    (folder) => normalizeFolderPath(folder.folderPath) === normalizedFolderPath
  )
  const containingParent = folders.find((folder) => isPathInside(folder.folderPath, folderPath))
  const descendants = folders.filter((folder) => isPathInside(folderPath, folder.folderPath))

  return { exactFolder, containingParent, descendants }
}

export const folderService = {
  async handleSelectedFolder(folderPath: string): Promise<HandleSelectedFolderDto> {
    let folderName = path.basename(folderPath)

    if (!folderName.length || folderName === undefined) {
      folderName = folderPath
    }

    const existing = await folderRepo.findByPath(folderPath)

    if (existing) {
      throw new FolderAlreadyExistsError()
    }

    const allFolders = await folderRepo.getAllFolders()
    const overlaps = findFolderOverlaps(folderPath, allFolders)

    if (overlaps.exactFolder) {
      throw new FolderAlreadyExistsError()
    }

    if (overlaps.containingParent) {
      throw new FolderAlreadyIncludedError(overlaps.containingParent.folderName)
    }

    const directoryData = await scanDirectory(folderPath)

    // First create folder
    const folderData = await folderRepo.saveFolder(folderPath, folderName)

    directoryData.results.sort((a, b) => b.birthDate.getTime() - a.birthDate.getTime())

    const mapped = directoryData.results.map((file) => ({
      ...file,
      birthDate: file.birthDate,
      folderId: folderData.id
    }))

    const replacedFolderIds = overlaps.descendants.map((folder) => folder.id)
    await imageRepo.moveImagesToFolder(replacedFolderIds, folderData.id)
    await folderRepo.deleteFoldersByIds(replacedFolderIds)

    persistEmitter.emit('files:persist', mapped)

    return {
      folderData: {
        ...folderData,
        totalImages: mapped.length
      },
      files: mapped,
      replacedFolderIds,
      errors: directoryData.errors
    }
  },
  async getAllFolders(): Promise<FolderData[]> {
    return await folderRepo.getAllFolders()
  },
  async getAllFoldersWithImages(): Promise<FolderWithImage[]> {
    return await folderRepo.getAllFoldersWithImages()
  },
  async getImagesForFolder(folderId: number): Promise<ImageWithThumbnail[]> {
    return await imageRepo.getImagesWithThumbnail(folderId)
  }
}

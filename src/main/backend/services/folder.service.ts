import { findByPath, saveFolder } from '@backend/repositories/folder.repo'
import { FolderAlreadyExistsError } from '@shared/errors/app-error'
import { FolderData } from '@shared/types/dto/folder.types'
import path from 'path'

export async function handleSelectedFolder(folderPath: string): Promise<FolderData> {
  const folderName = path.basename(folderPath)
  const existing = await findByPath(folderPath)

  if (existing) {
    throw new FolderAlreadyExistsError()
  }
  return await saveFolder(folderPath, folderName)
}

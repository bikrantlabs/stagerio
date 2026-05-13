import { findByPath, saveFolder } from '@backend/repositories/folder.repo'
import { scanDirectory } from '@backend/utils/scan-directory'
import { FolderAlreadyExistsError } from '@shared/errors/app-error'
import { FolderData } from '@shared/types/dto/folder.types'

import path from 'path'
export async function handleSelectedFolder(folderPath: string): Promise<FolderData> {
  let folderName = path.basename(folderPath)

  if (!folderName.length || folderName === undefined) {
    folderName = folderPath
  }

  const existing = await findByPath(folderPath)

  const data = await scanDirectory(folderPath)
  console.log(data)
  if (existing) {
    throw new FolderAlreadyExistsError()
  }

  return await saveFolder(folderPath, folderName)
}

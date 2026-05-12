import { saveFolder } from '@backend/repositories/folder.repo'
import { FolderData } from '@shared/types/dto/folder.types'
import path from 'path'

export async function handleSelectedFolder(folderPath: string): Promise<FolderData> {
  const folderName = path.basename(folderPath)
  const folderData = await saveFolder(folderPath, folderName)
  return folderData
}

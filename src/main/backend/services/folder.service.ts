import { persistEmitter } from '@backend/events/persist.event'
import { findByPath, saveFolder } from '@backend/repositories/folder.repo'
import { scanDirectory } from '@backend/utils/scan-directory'
import { FolderAlreadyExistsError } from '@shared/errors/app-error'
import { HandleSelectedFolderDto } from '@shared/types/dto/folder.types'
import path from 'path'
export async function handleSelectedFolder(folderPath: string): Promise<HandleSelectedFolderDto> {
  let folderName = path.basename(folderPath)

  if (!folderName.length || folderName === undefined) {
    folderName = folderPath
  }

  const existing = await findByPath(folderPath)

  if (existing) {
    throw new FolderAlreadyExistsError()
  }
  // First create folder
  const folderData = await saveFolder(folderPath, folderName)

  const directoryData = await scanDirectory(folderPath)

  directoryData.results.sort((a, b) => b.birthDate.getTime() - a.birthDate.getTime())

  const mapped = directoryData.results.map((file) => ({
    ...file,
    birthDate: file.birthDate,
    folderId: folderData.id
  }))

  console.log('Event emitted')

  persistEmitter.emit('files:persist', mapped)

  console.log('Returnign Data')
  return {
    folderData,
    files: mapped,
    errors: directoryData.errors
  }
}

import { getDb } from '@/db/db'
import { watchedFolders } from '@/db/schema'

export async function saveFolder(path: string, name: string) {
  const db = getDb()

  const data = await db
    .insert(watchedFolders)
    .values({
      folderName: name,
      folderPath: path
    })
    .returning()
  return data[0]
}

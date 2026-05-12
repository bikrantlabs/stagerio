import { getDb } from '@/db/db'
import { watchedFolders } from '@/db/schema'
import { eq } from 'drizzle-orm'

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

export async function findByPath(path: string) {
  const db = getDb()
  const data = await db.select().from(watchedFolders).where(eq(watchedFolders.folderPath, path))
  return data[0]
}

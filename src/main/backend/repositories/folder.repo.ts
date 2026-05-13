import { getDb } from '@/db/db'
import { images, watchedFolders } from '@/db/schema'
import { count, eq } from 'drizzle-orm'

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

export async function getAllFolders() {
  const db = getDb()
  return await db
    .select({
      id: watchedFolders.id,
      folderName: watchedFolders.folderName,
      folderPath: watchedFolders.folderPath,
      totalImages: count(images.id)
    })
    .from(watchedFolders)
    .leftJoin(images, eq(images.folderId, watchedFolders.id))
    .groupBy(watchedFolders.id)
}

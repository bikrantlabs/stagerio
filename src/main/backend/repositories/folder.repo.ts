import { getDb } from '@/db/db'
import { images, watchedFolders } from '@/db/schema'
import { FolderData } from '@shared/types/dto/folder.types'
import { FolderWithImage } from '@shared/types/entities'
import { count, eq, inArray } from 'drizzle-orm'

export const folderRepo = {
  async saveFolder(path: string, name: string) {
    const db = getDb()

    const data = await db
      .insert(watchedFolders)
      .values({
        folderName: name,
        folderPath: path
      })
      .returning()
    return data[0]
  },
  async findByPath(path: string) {
    const db = getDb()
    const data = await db.select().from(watchedFolders).where(eq(watchedFolders.folderPath, path))
    return data[0]
  },
  async deleteFoldersByIds(folderIds: number[]) {
    if (folderIds.length === 0) return []

    const db = getDb()
    return await db.delete(watchedFolders).where(inArray(watchedFolders.id, folderIds)).returning()
  },
  async getAllFolders(): Promise<FolderData[]> {
    const db = getDb()
    const data = await db
      .select({
        id: watchedFolders.id,
        folderName: watchedFolders.folderName,
        folderPath: watchedFolders.folderPath,
        totalImages: count(images.id)
      })
      .from(watchedFolders)
      .leftJoin(images, eq(images.folderId, watchedFolders.id))
      .groupBy(watchedFolders.id)
    return data
  },
  async getAllFoldersWithImages(): Promise<FolderWithImage[]> {
    const db = getDb()

    const rows = await db
      .select({
        folder: {
          id: watchedFolders.id,
          folderName: watchedFolders.folderName,
          folderPath: watchedFolders.folderPath
        },

        image: {
          id: images.id,
          name: images.name,
          path: images.path,
          size: images.size,
          birthDate: images.birthDate,
          folderId: images.folderId,
          height: images.height,
          width: images.width
        }
      })
      .from(watchedFolders)
      .leftJoin(images, eq(images.folderId, watchedFolders.id))

    const folderMap = new Map<number, FolderWithImage>()

    for (const row of rows) {
      const folder = row.folder

      if (!folderMap.has(folder.id)) {
        folderMap.set(folder.id, {
          id: folder.id,
          folderName: folder.folderName,
          folderPath: folder.folderPath,
          images: []
        })
      }

      if (row.image && row.image.id !== null) {
        folderMap.get(folder.id)!.images.push(row.image)
      }
    }

    return Array.from(folderMap.values())
  }
}

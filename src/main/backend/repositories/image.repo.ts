import { getDb } from '@/db/db'
import { images, thumbnails } from '@/db/schema'
import { Image, ImageWithThumbnail } from '@shared/types/entities'
import { desc, eq, inArray } from 'drizzle-orm'

export const imageRepo = {
  async getImageMetadata(folderId: number): Promise<Image[]> {
    const db = getDb()

    const query = db
      .select({
        id: images.id,
        name: images.name,
        path: images.path,
        size: images.size,
        birthDate: images.birthDate,
        folderId: images.folderId,
        height: images.height,
        width: images.width
      })
      .from(images)
      .orderBy(desc(images.birthDate))

    if (folderId === 0) {
      return await query
    }

    return await query.where(eq(images.folderId, folderId))
  },

  async getImagesByIds(imageIds: number[]): Promise<Image[]> {
    if (imageIds.length === 0) return []

    const db = getDb()

    return await db
      .select({
        id: images.id,
        name: images.name,
        path: images.path,
        size: images.size,
        birthDate: images.birthDate,
        folderId: images.folderId,
        height: images.height,
        width: images.width
      })
      .from(images)
      .where(inArray(images.id, imageIds))
  },

  async getImageById(imageId: number): Promise<Image | null> {
    const db = getDb()

    const data = await db
      .select({
        id: images.id,
        name: images.name,
        path: images.path,
        size: images.size,
        birthDate: images.birthDate,
        folderId: images.folderId,
        height: images.height,
        width: images.width
      })
      .from(images)
      .where(eq(images.id, imageId))

    return data[0] ?? null
  },

  async moveImagesToFolder(sourceFolderIds: number[], targetFolderId: number) {
    if (sourceFolderIds.length === 0) return []

    const db = getDb()

    return await db
      .update(images)
      .set({ folderId: targetFolderId })
      .where(inArray(images.folderId, sourceFolderIds))
      .returning()
  },

  async getImagesWithThumbnail(folderId: number): Promise<ImageWithThumbnail[]> {
    const db = getDb()

    let data: ImageWithThumbnail[] = []
    if (folderId === 0) {
      // This is for all folders,
      data = await db
        .select({
          id: images.id,
          name: images.name,
          path: images.path,
          size: images.size,
          birthDate: images.birthDate,
          folderId: images.folderId,
          height: images.height,
          width: images.width,
          thumbnail: {
            ...thumbnails
          }
        })
        .from(images)

        .leftJoin(thumbnails, eq(images.id, thumbnails.imageId))
    } else {
      data = await db
        .select({
          id: images.id,
          name: images.name,
          path: images.path,
          size: images.size,
          birthDate: images.birthDate,
          folderId: images.folderId,
          height: images.height,
          width: images.width,
          thumbnail: {
            ...thumbnails
          }
        })
        .from(images)
        .where(eq(images.folderId, folderId))
        .leftJoin(thumbnails, eq(images.id, thumbnails.imageId))
    }

    return data
  }
}

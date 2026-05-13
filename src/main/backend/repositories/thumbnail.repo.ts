import { getDb } from '@/db/db'
import { thumbnails } from '@/db/schema'
import { inArray } from 'drizzle-orm'

export type ThumbnailInsert = {
  imageId: number
  height: number
  width: number
  data: Buffer
}

export async function insertThumbnails(data: ThumbnailInsert[]) {
  if (data.length === 0) return []

  const db = getDb()
  const res = await db.insert(thumbnails).values(data).onConflictDoNothing().returning()
  return res
}

export async function getThumbnailsByImageIds(imageIds: number[]) {
  if (imageIds.length === 0) return []

  const db = getDb()

  return await db.select().from(thumbnails).where(inArray(thumbnails.imageId, imageIds))
}

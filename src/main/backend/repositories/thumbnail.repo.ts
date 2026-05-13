import { getDb } from '@/db/db'
import { thumbnails } from '@/db/schema'

export type ThumbnailInsert = {
  fileId: number
  height: number
  width: number
  data: Buffer
}

export async function insertThumbnails(data: ThumbnailInsert[]) {
  const db = getDb()
  const res = await db.insert(thumbnails).values(data).onConflictDoNothing().returning()
  return res
}

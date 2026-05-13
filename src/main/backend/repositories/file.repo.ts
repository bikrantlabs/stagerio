import { getDb } from '@/db/db'
import { images } from '@/db/schema'
import { ImageWithMetadata } from '@shared/types/dto/files.types'

export async function insertFiles(_files: ImageWithMetadata[]) {
  const mapped = _files.map((file) => ({
    ...file,
    birthDate: file.birthDate.toISOString()
  }))
  const db = getDb()

  const data = await db.insert(images).values(mapped).onConflictDoNothing().returning()
  return data
}

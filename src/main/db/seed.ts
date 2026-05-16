import { eq } from 'drizzle-orm'
import { getDb } from './db'
import { seedMeta, solidBackgrounds, borders, shadows } from './schema'
import { DEFAULT_SOLID_BACKGROUNDS, DEFAULT_BORDERS, DEFAULT_SHADOWS } from './defaults'

export async function seed() {
  const db = getDb()

  const alreadySeeded = await db.select().from(seedMeta).where(eq(seedMeta.key, 'seeded')).limit(1)
  if (alreadySeeded.length > 0) {
    console.log('Seed already run.')
    return
  }

  await db.insert(solidBackgrounds).values(DEFAULT_SOLID_BACKGROUNDS)
  await db.insert(borders).values(DEFAULT_BORDERS)
  await db.insert(shadows).values(DEFAULT_SHADOWS)

  await db.insert(seedMeta).values({ key: 'seeded', value: 'true' })
  console.log('[DB] Seed complete')
}

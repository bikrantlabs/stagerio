import { eq } from 'drizzle-orm'
import { getDb } from './db'

import { borders, effectPresets, seedMeta, shadows, solidBackgrounds } from './schema'
import {
  DEFAULT_PRESET_NAME,
  PALETTE_BACKGROUNDS,
  PALETTE_BORDERS,
  PALETTE_SHADOWS
} from './defaults'
// seed.ts

export async function seed() {
  const db = getDb()

  const alreadySeeded = await db.select().from(seedMeta).where(eq(seedMeta.key, 'seeded')).limit(1)
  if (alreadySeeded.length > 0) {
    console.log('Seed already run.')
    return
  }

  // Let the DB assign the ID
  const [preset] = await db
    .insert(effectPresets)
    .values({ name: DEFAULT_PRESET_NAME })
    .returning({ id: effectPresets.id })

  const presetId = preset.id

  await db.insert(solidBackgrounds).values(PALETTE_BACKGROUNDS.map((bg) => ({ ...bg, presetId })))

  await db.insert(shadows).values(PALETTE_SHADOWS.map((s) => ({ ...s, presetId })))

  await db.insert(borders).values(PALETTE_BORDERS.map((b) => ({ ...b, presetId })))

  await db.insert(seedMeta).values({ key: 'seeded', value: 'true' })
  console.log('[DB] Seed complete')
}

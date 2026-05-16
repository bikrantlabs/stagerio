import { getDb } from '@/db/db'
import { effectPresets, solidBackgrounds, borders, shadows } from '@/db/schema'
import { Preset, SolidBackground, Border, Shadow } from '@shared/types/editor-effects'
import { eq } from 'drizzle-orm'

export const editorRepo = {
  async getPresets(): Promise<Preset[]> {
    const db = getDb()
    const rows = await db
      .select()
      .from(effectPresets)
      .innerJoin(solidBackgrounds, eq(effectPresets.solidBackgroundId, solidBackgrounds.id))
      .innerJoin(borders, eq(effectPresets.borderId, borders.id))
      .innerJoin(shadows, eq(effectPresets.shadowId, shadows.id))

    return rows.map((row) => ({
      id: row.effect_presets.id,
      name: row.effect_presets.name,
      solidBackground: row.solid_backgrounds,
      border: row.borders,
      shadow: row.shadows,
      padding: row.effect_presets.padding
    }))
  },

  async getSolidBackgrounds(): Promise<SolidBackground[]> {
    const db = getDb()
    return await db.select().from(solidBackgrounds)
  },

  async getBorders(): Promise<Border[]> {
    const db = getDb()
    return await db.select().from(borders)
  },

  async getShadows(): Promise<Shadow[]> {
    const db = getDb()
    return await db.select().from(shadows)
  }
}

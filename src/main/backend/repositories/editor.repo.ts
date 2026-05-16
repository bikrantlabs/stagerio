import { getDb } from '@/db/db'
import { borders, effectPresets, shadows, solidBackgrounds } from '@/db/schema'
import { Preset } from '@shared/types/editor-effects'
import { eq } from 'drizzle-orm'

export const editorRepo = {
  async getPresets(): Promise<Preset[]> {
    const db = getDb()
    const rows = await db
      .select()
      .from(effectPresets)
      .leftJoin(solidBackgrounds, eq(effectPresets.id, solidBackgrounds.presetId))
      .leftJoin(shadows, eq(effectPresets.id, shadows.presetId))
      .leftJoin(borders, eq(effectPresets.id, borders.presetId))

    const presetMap = new Map<number, Preset>()

    for (const row of rows) {
      const {
        effect_presets: preset,
        solid_backgrounds: bg,
        shadows: shadow,
        borders: border
      } = row

      if (!presetMap.has(preset.id)) {
        presetMap.set(preset.id, {
          id: preset.id,
          name: preset.name,
          solidBackgrounds: [],
          shadows: [],
          borders: []
        })
      }

      const entry = presetMap.get(preset.id)!

      if (bg && !entry.solidBackgrounds.some((b) => b.id === bg.id)) {
        entry.solidBackgrounds.push({ id: bg.id, color: bg.color, alpha: bg.alpha })
      }

      if (shadow && !entry.shadows.some((s) => s.id === shadow.id)) {
        entry.shadows.push({
          id: shadow.id,
          name: shadow.name,
          color: shadow.color,
          alpha: shadow.alpha,
          offsetX: shadow.offsetX,
          offsetY: shadow.offsetY,
          blur: shadow.blur
        })
      }

      if (border && !entry.borders.some((b) => b.id === border.id)) {
        entry.borders.push({
          id: border.id,
          color: border.color,
          radius: border.radius,
          width: border.width
        })
      }
    }

    return Array.from(presetMap.values())
  }
}

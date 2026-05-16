import { StateCreator } from 'zustand'
import type {
  Preset,
  SolidBackground,
  Border,
  Shadow,
  PresetSliceState,
  EditorStoreStateFields
} from './types'

export type PresetSlice = PresetSliceState & {
  loadPresets: (presets: Preset[]) => void
  selectPreset: (presetId: number) => void
  loadLibraryData: (backgrounds: SolidBackground[], borders: Border[], shadows: Shadow[]) => void
}

export const createPresetSlice: StateCreator<EditorStoreStateFields, [], [], PresetSlice> = (
  set,
  get
) => ({
  presets: [],
  activePresetId: null,

  loadPresets: (presets) => set({ presets }),

  loadLibraryData: (backgrounds, borders, shadows) =>
    set({
      savedBackgroundSwatches: backgrounds,
      activeBackgroundSwatch: backgrounds[0],
      borderColor: { alpha: 1, hex: borders[0].color },
      shadow: shadows[0],
      savedBorderColors: borders.map((b) => ({ hex: b.color, alpha: 1 })),
      savedShadowColors: shadows.map((s) => ({ hex: s.color, alpha: s.alpha }))
    }),

  selectPreset: (presetId) => {
    const preset = get().presets.find((p: Preset) => p.id === presetId)
    if (!preset) return

    set({
      activePresetId: presetId,
      activeBackgroundSwatch: preset.solidBackground,
      borderColor: { hex: preset.border.color, alpha: 1 },
      imageBorderRadius: preset.border.radius,
      borderWidth: preset.border.width,
      shadow: preset.shadow,
      padding: preset.padding
    })
  }
})

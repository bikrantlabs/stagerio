import { StateCreator } from 'zustand'
import type { SolidBackground, BackgroundSliceState } from './types'

export const DEFAULT_SOLID_BACKGROUND: SolidBackground = { color: '#000000', alpha: 1 }

export type BackgroundSlice = BackgroundSliceState & {
  setEnableBackground: (enable: boolean) => void
  setBackgroundType: (type: 'solid' | 'image' | 'gradient') => void
  setSavedBackgroundSwatches: (swatches: SolidBackground[]) => void
  setActiveBackgroundSwatch: (swatch: SolidBackground) => void
  addBackgroundSwatch: (swatch: SolidBackground) => void
}

function isSameBackground(a: SolidBackground, b: SolidBackground): boolean {
  return a.color.toLowerCase() === b.color.toLowerCase() && a.alpha === b.alpha
}

export const createBackgroundSlice: StateCreator<BackgroundSliceState, [], [], BackgroundSlice> = (
  set
) => ({
  backgroundType: 'solid',
  savedBackgroundSwatches: [DEFAULT_SOLID_BACKGROUND],
  activeBackgroundSwatch: DEFAULT_SOLID_BACKGROUND,
  backgroundEnabled: true,

  setBackgroundType: (type) => set({ backgroundType: type }),
  setEnableBackground: (enable) => set({ backgroundEnabled: enable }),

  setSavedBackgroundSwatches: (swatches) => set({ savedBackgroundSwatches: swatches }),

  setActiveBackgroundSwatch: (swatch) => set({ activeBackgroundSwatch: swatch }),

  addBackgroundSwatch: (swatch) =>
    set((state) => {
      const exists = state.savedBackgroundSwatches.some((s) => isSameBackground(s, swatch))
      if (exists) return {}
      return { savedBackgroundSwatches: [...state.savedBackgroundSwatches, swatch] }
    })
})

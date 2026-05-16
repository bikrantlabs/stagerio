import { StateCreator } from 'zustand'
import { SAVED_BACKGROUND, SOLID_COLOR } from './types'

export type BackgroundSlice = {
  backgroundEnabled: boolean
  backgroundType: 'solid' | 'image' | 'gradient'
  savedBackgroundSwatches: SOLID_COLOR[]
  activeBackgroundSwatch: SOLID_COLOR

  setEnableBackground: (enable: boolean) => void
  setBackgroundType: (type: 'solid' | 'image' | 'gradient') => void
  setSavedBackgroundSwatches: (swatches: SOLID_COLOR[]) => void
  setActiveBackgroundSwatch: (swatch: SOLID_COLOR) => void
  addBackgroundSwatch: (swatch: SOLID_COLOR) => void
}

function isSameColor(a: SOLID_COLOR, b: SOLID_COLOR): boolean {
  return a.hex.toLowerCase() === b.hex.toLowerCase() && a.alpha === b.alpha
}

export const createBackgroundSlice: StateCreator<BackgroundSlice, [], [], BackgroundSlice> = (
  set
) => ({
  backgroundType: 'solid',
  savedBackgroundSwatches: SAVED_BACKGROUND,
  activeBackgroundSwatch: SAVED_BACKGROUND[0],
  backgroundEnabled: true,

  setBackgroundType: (type) => set({ backgroundType: type }),
  setEnableBackground: (enable) => set({ backgroundEnabled: enable }),

  setSavedBackgroundSwatches: (swatches) => set({ savedBackgroundSwatches: swatches }),

  setActiveBackgroundSwatch: (swatch) => set({ activeBackgroundSwatch: swatch }),

  addBackgroundSwatch: (swatch) =>
    set((state) => {
      const exists = state.savedBackgroundSwatches.some((s) => isSameColor(s, swatch))
      if (exists) return {}
      return { savedBackgroundSwatches: [...state.savedBackgroundSwatches, swatch] }
    })
})

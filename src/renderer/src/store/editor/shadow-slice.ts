import { StateCreator } from 'zustand'
import { DEFAULT_SHADOW, SAVED_BACKGROUND, Shadow, SOLID_COLOR } from './types'

export type ShadowSlice = {
  shadow: Shadow
  shadowEnabled: boolean
  savedShadowColors: SOLID_COLOR[]

  setShadow: (shadow: Shadow) => void
  setShadowEnabled: (enabled: boolean) => void
  setSavedShadowColors: (colors: SOLID_COLOR[]) => void
  addShadowColor: (swatch: SOLID_COLOR) => void
}

function isSameColor(a: SOLID_COLOR, b: SOLID_COLOR): boolean {
  return a.hex.toLowerCase() === b.hex.toLowerCase() && a.alpha === b.alpha
}

export const createShadowSlice: StateCreator<ShadowSlice, [], [], ShadowSlice> = (set) => ({
  shadow: DEFAULT_SHADOW,
  shadowEnabled: true,
  savedShadowColors: [{ hex: '#000000', alpha: 0.5 }, ...SAVED_BACKGROUND],

  setShadow: (shadow) => set({ shadow }),

  setShadowEnabled: (enabled) => set({ shadowEnabled: enabled }),

  setSavedShadowColors: (colors) => set({ savedShadowColors: colors }),

  addShadowColor: (swatch) =>
    set((state) => {
      const exists = state.savedShadowColors.some((c) => isSameColor(c, swatch))
      if (exists) return {}
      return { savedShadowColors: [...state.savedShadowColors, swatch] }
    })
})

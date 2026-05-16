import { StateCreator } from 'zustand'
import type { Shadow, Color, ShadowSliceState } from './types'

export type ShadowSlice = ShadowSliceState & {
  setShadow: (shadow: Shadow) => void
  setShadowEnabled: (enabled: boolean) => void
  setSavedShadowColors: (colors: Color[]) => void
  addShadowColor: (swatch: Color) => void
}

export const createShadowSlice: StateCreator<ShadowSliceState, [], [], ShadowSlice> = (set) => ({
  shadow: { name: '', offsetX: 5, offsetY: 5, blur: 10, color: '#000000', alpha: 0.5 },
  shadowEnabled: true,
  savedShadowColors: [{ hex: '#000000', alpha: 1 }],

  setShadow: (shadow) => set({ shadow }),

  setShadowEnabled: (enabled) => set({ shadowEnabled: enabled }),

  setSavedShadowColors: (colors) => set({ savedShadowColors: colors }),

  addShadowColor: (swatch) =>
    set((state) => {
      const exists = state.savedShadowColors.some(
        (c) => c.hex.toLowerCase() === swatch.hex.toLowerCase() && c.alpha === swatch.alpha
      )
      if (exists) return {}
      return { savedShadowColors: [...state.savedShadowColors, swatch] }
    })
})

import { StateCreator } from 'zustand'
import type { Color, BorderSliceState } from './types'

export type BorderSlice = BorderSliceState & {
  setImageBorderRadius: (radius: number) => void
  setBorderEnabled: (enabled: boolean) => void
  setBorderColor: (color: Color) => void
  setSavedBorderColors: (colors: Color[]) => void
  addBorderColor: (color: Color) => void
  setBorderWidth: (width: number) => void
}

export const createBorderSlice: StateCreator<BorderSliceState, [], [], BorderSlice> = (set) => ({
  imageBorderRadius: 8,
  borderEnabled: true,
  borderColor: { hex: '#000000', alpha: 1 },
  savedBorderColors: [{ hex: '#000000', alpha: 1 }],
  borderWidth: 1,

  setImageBorderRadius: (radius) => set({ imageBorderRadius: radius }),

  setBorderEnabled: (enabled) => set({ borderEnabled: enabled }),

  setBorderColor: (color) => set({ borderColor: color }),

  setSavedBorderColors: (colors) => set({ savedBorderColors: colors }),

  addBorderColor: (color) =>
    set((state) => {
      const exists = state.savedBorderColors.some(
        (c) => c.hex.toLowerCase() === color.hex.toLowerCase() && c.alpha === color.alpha
      )
      if (exists) return {}
      return { savedBorderColors: [...state.savedBorderColors, color] }
    }),

  setBorderWidth: (width) => set({ borderWidth: width })
})

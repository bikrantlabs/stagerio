import { StateCreator } from 'zustand'
import {
  DEFAULT_BORDER_WIDTH,
  DEFAULT_IMAGE_BORDER_RADIUS,
  SAVED_BACKGROUND,
  SOLID_COLOR
} from './types'

export type BorderSlice = {
  imageBorderRadius: number
  borderEnabled: boolean
  borderColor: SOLID_COLOR
  savedBorderColors: SOLID_COLOR[]
  borderWidth: number

  setImageBorderRadius: (radius: number) => void
  setBorderEnabled: (enabled: boolean) => void
  setBorderColor: (color: SOLID_COLOR) => void
  setSavedBorderColors: (colors: SOLID_COLOR[]) => void
  addBorderColor: (color: SOLID_COLOR) => void
  setBorderWidth: (width: number) => void
}

function isSameColor(a: SOLID_COLOR, b: SOLID_COLOR): boolean {
  return a.hex.toLowerCase() === b.hex.toLowerCase() && a.alpha === b.alpha
}

export const createBorderSlice: StateCreator<BorderSlice, [], [], BorderSlice> = (set) => ({
  imageBorderRadius: DEFAULT_IMAGE_BORDER_RADIUS,
  borderEnabled: true,
  borderColor: { alpha: 1, hex: '#000000' },
  savedBorderColors: SAVED_BACKGROUND,
  borderWidth: DEFAULT_BORDER_WIDTH,

  setImageBorderRadius: (radius) => set({ imageBorderRadius: radius }),

  setBorderEnabled: (enabled) => set({ borderEnabled: enabled }),

  setBorderColor: (color) => set({ borderColor: color }),

  setSavedBorderColors: (colors) => set({ savedBorderColors: colors }),

  addBorderColor: (color) =>
    set((state) => {
      const exists = state.savedBorderColors.some((c) => isSameColor(c, color))
      if (exists) return {}
      return { savedBorderColors: [...state.savedBorderColors, color] }
    }),

  setBorderWidth: (width) => set({ borderWidth: width })
})

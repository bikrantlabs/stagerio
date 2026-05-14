import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'

import {
  DEFAULT_BORDER_WIDTH,
  DEFAULT_IMAGE_BORDER_RADIUS,
  DEFAULT_PADDING,
  EditorState,
  SAVED_BACKGROUND,
  SOLID_COLOR
} from './types'

function isSameColor(a: SOLID_COLOR, b: SOLID_COLOR): boolean {
  return a.hex.toLowerCase() === b.hex.toLowerCase() && a.alpha === b.alpha
}

export const useEditorStore = create<EditorState>()(
  subscribeWithSelector((set) => ({
    // Active image
    activeEditingImage: null,

    // Background
    backgroundType: 'solid',

    savedBackgroundSwatches: SAVED_BACKGROUND,
    activeBackgroundSwatch: SAVED_BACKGROUND[0],

    // Border
    imageBorderRadius: DEFAULT_IMAGE_BORDER_RADIUS,

    borderColor: { alpha: 1, hex: '#000000' },

    savedBorderColors: SAVED_BACKGROUND,
    borderWidth: DEFAULT_BORDER_WIDTH,

    // Padding
    padding: DEFAULT_PADDING,

    // Image actions
    setActiveEditingImage: (image) =>
      set({
        activeEditingImage: image
      }),

    // Background actions
    setBackgroundType: (type) =>
      set({
        backgroundType: type
      }),

    setSavedBackgroundSwatches: (swatches) =>
      set({
        savedBackgroundSwatches: swatches
      }),

    addBackgroundSwatch: (swatch) =>
      set((state) => {
        const exists = state.savedBackgroundSwatches.some((s) => isSameColor(s, swatch))

        if (exists) return {}

        return {
          savedBackgroundSwatches: [...state.savedBackgroundSwatches, swatch]
        }
      }),

    setActiveBackgroundSwatch: (swatch) =>
      set({
        activeBackgroundSwatch: swatch
      }),

    // Border actions
    setImageBorderRadius: (radius) =>
      set({
        imageBorderRadius: radius
      }),

    setBorderColor: (color) =>
      set({
        borderColor: color
      }),

    setSavedBorderColors: (colors) =>
      set({
        savedBorderColors: colors
      }),

    addBorderColor: (color) =>
      set((state) => {
        const exists = state.savedBorderColors.some((c) => isSameColor(c, color))

        if (exists) return {}

        return {
          savedBorderColors: [...state.savedBorderColors, color]
        }
      }),

    setBorderWidth: (width) =>
      set({
        borderWidth: width
      }),

    // Padding actions
    setPadding: (padding) =>
      set({
        padding
      })
  }))
)

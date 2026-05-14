import { Image } from '@shared/types/entities'
import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'
export const ALL_FOLDERS = 'ALL' as const

export type SOLID_COLOR_SWATCH = {
  hex: string
  alpha: number
}

const SAVED_SWATCHES_DEFAULT: SOLID_COLOR_SWATCH[] = [
  { hex: '#22C55E', alpha: 1 },
  { hex: '#3B82F6', alpha: 1 },
  { hex: '#8B5CF6', alpha: 1 },
  { hex: '#A855F7', alpha: 1 },
  { hex: '#EC4899', alpha: 1 },
  { hex: '#EF4444', alpha: 1 },
  { hex: '#F97316', alpha: 1 },
  { hex: '#F59E0B', alpha: 1 }
]
type State = {
  activeEditingImage: Image | null
  savedSwatches: SOLID_COLOR_SWATCH[]
  backgroundColor: string
}

type Actions = {
  setActiveEditingImage: (image: State['activeEditingImage']) => void
  setBackgroundColor: (color: string) => void
  setSavedSwatches: (swatches: SOLID_COLOR_SWATCH[]) => void
  saveSwatch: (swatch: SOLID_COLOR_SWATCH) => void
}

export const useEditorStore = create<State & Actions>()(
  subscribeWithSelector((set) => ({
    activeEditingImage: null,
    backgroundColor: '#ffffff',
    savedSwatches: SAVED_SWATCHES_DEFAULT,

    setActiveEditingImage: (image) => set({ activeEditingImage: image }),
    setBackgroundColor: (color) => set({ backgroundColor: color }),
    setSavedSwatches: (swatches) => set({ savedSwatches: swatches }),
    saveSwatch: (swatch) =>
      set((state) => {
        const exists = state.savedSwatches.some(
          (s) => s.hex.toLowerCase() === swatch.hex.toLowerCase() && s.alpha === swatch.alpha
        )
        if (exists) return {}
        return { savedSwatches: [...state.savedSwatches, swatch] }
      })
  }))
)

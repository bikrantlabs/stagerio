import { StateCreator } from 'zustand'
import { Image, ImageSliceState } from './types'

export type ImageSlice = ImageSliceState & {
  setActiveEditingImage: (image: Image) => void
}

export const createImageSlice: StateCreator<ImageSliceState, [], [], ImageSlice> = (set) => ({
  activeEditingImage: null,

  setActiveEditingImage: (image) => set({ activeEditingImage: image })
})

import { StateCreator } from 'zustand'
import { Image } from './types'

export type ImageSlice = {
  activeEditingImage: Image | null
  setActiveEditingImage: (image: Image) => void
}

export const createImageSlice: StateCreator<ImageSlice, [], [], ImageSlice> = (set) => ({
  activeEditingImage: null,

  setActiveEditingImage: (image) => set({ activeEditingImage: image })
})

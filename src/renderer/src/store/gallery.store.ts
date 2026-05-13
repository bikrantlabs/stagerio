import { ImageMetadata } from '@shared/types/dto/gallery.types'
import { create } from 'zustand'

type State = {
  images: ImageMetadata[]
  isLoading: boolean
  error: string | null
}

type Actions = {
  setImages: (images: ImageMetadata[]) => void
  setLoading: (isLoading: boolean) => void
  setError: (error: string | null) => void
}
const initialState = {
  images: [],
  isLoading: false,
  error: null
}
export const useGalleryStore = create<State & Actions>((set) => ({
  ...initialState,
  setImages: (images) => set(() => ({ images })),
  setLoading: (isLoading) => set(() => ({ isLoading })),
  setError: (error) => set(() => ({ error }))
}))

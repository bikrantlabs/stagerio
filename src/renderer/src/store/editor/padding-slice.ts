import { StateCreator } from 'zustand'
import { DEFAULT_PADDING } from './types'

export type PaddingSlice = {
  padding: number
  setPadding: (padding: number) => void
}

export const createPaddingSlice: StateCreator<PaddingSlice, [], [], PaddingSlice> = (set) => ({
  padding: DEFAULT_PADDING,

  setPadding: (padding) => set({ padding })
})

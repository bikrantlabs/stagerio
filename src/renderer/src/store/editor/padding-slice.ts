import { StateCreator } from 'zustand'
import { PaddingSliceState } from './types'

export const DEFAULT_PADDING = 32

export type PaddingSlice = PaddingSliceState & {
  setPadding: (padding: number) => void
}

export const createPaddingSlice: StateCreator<PaddingSliceState, [], [], PaddingSlice> = (set) => ({
  padding: DEFAULT_PADDING,

  setPadding: (padding) => set({ padding })
})

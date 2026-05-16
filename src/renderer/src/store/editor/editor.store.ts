import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'

import { createImageSlice, ImageSlice } from './image-slice'
import { createBackgroundSlice, BackgroundSlice } from './background-slice'
import { createBorderSlice, BorderSlice } from './border-slice'
import { createPaddingSlice, PaddingSlice } from './padding-slice'
import { createShadowSlice, ShadowSlice } from './shadow-slice'
import { createPresetSlice, PresetSlice } from './preset-slice'

// The full store type — re-exported so consumers can use it where needed
export type EditorState = ImageSlice &
  BackgroundSlice &
  BorderSlice &
  PaddingSlice &
  ShadowSlice &
  PresetSlice

// Re-export slice types for convenience
export type { ImageSlice, BackgroundSlice, BorderSlice, PaddingSlice, ShadowSlice, PresetSlice }

export const useEditorStore = create<EditorState>()(
  subscribeWithSelector((...a) => ({
    ...createImageSlice(...a),
    ...createBackgroundSlice(...a),
    ...createBorderSlice(...a),
    ...createPaddingSlice(...a),
    ...createShadowSlice(...a),
    ...createPresetSlice(...a)
  }))
)

import type { Color, SolidBackground, Shadow, Border, Preset } from '@shared/types/editor-effects'
import type { Image } from '@shared/types/entities'

export type { Color, SolidBackground, Shadow, Border, Preset }
export type { Image }

export type ImageSliceState = {
  activeEditingImage: Image | null
}

export type BackgroundSliceState = {
  backgroundEnabled: boolean
  backgroundType: 'solid' | 'image' | 'gradient'
  savedBackgroundSwatches: SolidBackground[]
  activeBackgroundSwatch: SolidBackground
}

export type BorderSliceState = {
  imageBorderRadius: number
  borderEnabled: boolean
  borderColor: Color
  savedBorderColors: Color[]
  borderWidth: number
}

export type ShadowSliceState = {
  shadow: Shadow
  shadowEnabled: boolean
  savedShadowColors: Color[]
}

export type PaddingSliceState = {
  padding: number
}

export type PresetSliceState = {
  presets: Preset[]
  activePresetId: number | null
}

export type EditorStoreStateFields = ImageSliceState &
  BackgroundSliceState &
  BorderSliceState &
  ShadowSliceState &
  PaddingSliceState &
  PresetSliceState

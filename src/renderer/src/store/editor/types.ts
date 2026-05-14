import { Image } from '@shared/types/entities'

export type SOLID_COLOR = {
  hex: string
  alpha: number
}

export const DEFAULT_PADDING = 32
export const DEFAULT_IMAGE_BORDER_RADIUS = 8
export const DEFAULT_BORDER_WIDTH = 1

export const SAVED_BACKGROUND: SOLID_COLOR[] = [
  { hex: '#22C55E', alpha: 1 },
  { hex: '#3B82F6', alpha: 1 },
  { hex: '#8B5CF6', alpha: 1 },
  { hex: '#A855F7', alpha: 1 },
  { hex: '#EC4899', alpha: 1 },
  { hex: '#EF4444', alpha: 1 },
  { hex: '#F97316', alpha: 1 },
  { hex: '#F59E0B', alpha: 1 }
]

type ImageState = {
  activeEditingImage: Image | null
  setActiveEditingImage: (image: Image) => void
}

type BackgroundState = {
  backgroundType: 'solid' | 'image' | 'gradient'
  savedBackgroundSwatches: SOLID_COLOR[]
  activeBackgroundSwatch: SOLID_COLOR

  setBackgroundType: (type: 'solid' | 'image' | 'gradient') => void
  setSavedBackgroundSwatches: (swatches: SOLID_COLOR[]) => void
  setActiveBackgroundSwatch: (swatch: SOLID_COLOR) => void
  addBackgroundSwatch: (swatch: SOLID_COLOR) => void
}

type BorderState = {
  imageBorderRadius: number
  borderColor: SOLID_COLOR
  savedBorderColors: SOLID_COLOR[]
  borderWidth: number

  setImageBorderRadius: (radius: number) => void
  setBorderColor: (color: SOLID_COLOR) => void
  setSavedBorderColors: (colors: SOLID_COLOR[]) => void
  addBorderColor: (swatch: SOLID_COLOR) => void
  setBorderWidth: (width: number) => void
}

// Padding:
type PaddingState = {
  padding: number
  setPadding: (padding: number) => void
}

export interface EditorState extends ImageState, BackgroundState, BorderState, PaddingState {}

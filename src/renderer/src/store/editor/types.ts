import { SOLID_BACKGROUND } from '@shared/types/editor-effects'
import { Image } from '@shared/types/entities'

export type SOLID_COLOR = {
  hex: string
  alpha: number
}

export type Shadow = {
  x: number
  y: number
  blur: number
  color: SOLID_COLOR
}

export const DEFAULT_PADDING = 32
export const DEFAULT_IMAGE_BORDER_RADIUS = 8
export const DEFAULT_BORDER_WIDTH = 1

export const SAVED_BACKGROUND: SOLID_COLOR[] = [
  { hex: '#22C55E', alpha: 1 },
  { hex: '#3B82F6', alpha: 1 },
  { hex: '#A855F7', alpha: 1 },
  { hex: '#EC4899', alpha: 1 },
  { hex: '#EF4444', alpha: 1 },
  { hex: '#F97316', alpha: 1 },
  { hex: '#F59E0B', alpha: 1 },
  { hex: '#292929', alpha: 1 },
  { hex: '#f0dbcb', alpha: 1 },
  { hex: '#e4d9e6', alpha: 1 }
]
export const DEFAULT_BORDER_COLORS: Omit<SOLID_BACKGROUND, 'alpha'>[] = [
  { id: 1, hex: '#22C55E' },
  { id: 2, hex: '#3B82F6' },
  { id: 3, hex: '#8B5CF6' }
]

export const DEFAULT_SHADOW: Shadow = {
  color: { hex: '#000000', alpha: 0.5 },
  blur: 10,
  x: 5,
  y: 5
}

export type { Image }

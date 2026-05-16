// defaults.ts

import type { SolidBackground, Shadow, Border } from '@shared/types/editor-effects'

// These are the palette options

export const PALETTE_BACKGROUNDS: Omit<SolidBackground, 'id'>[] = [
  { color: '#22C55E', alpha: 1 },
  { color: '#3B82F6', alpha: 1 },
  { color: '#8B5CF6', alpha: 1 },
  { color: '#A855F7', alpha: 1 },
  { color: '#EC4899', alpha: 1 },
  { color: '#EF4444', alpha: 1 },
  { color: '#F97316', alpha: 1 },
  { color: '#F59E0B', alpha: 1 },
  { color: '#292929', alpha: 1 },
  { color: '#f0dbcb', alpha: 1 },
  { color: '#e4d9e6', alpha: 1 }
]

export const PALETTE_SHADOWS: Omit<Shadow, 'id'>[] = [
  { name: 'Small', offsetX: 5, offsetY: 5, blur: 10, color: '#000000', alpha: 1 },
  { name: 'Medium', offsetX: 10, offsetY: 10, blur: 20, color: '#000000', alpha: 0.5 },
  { name: 'Large', offsetX: 15, offsetY: 15, blur: 30, color: '#000000', alpha: 0.25 }
]

export const PALETTE_BORDERS: Omit<Border, 'id'>[] = [
  { color: '#22C55E', radius: 8, width: 1 },
  { color: '#3B82F6', radius: 8, width: 1 },
  { color: '#8B5CF6', radius: 8, width: 1 }
]

// The default preset definition
export const DEFAULT_PRESET_NAME = 'Default'

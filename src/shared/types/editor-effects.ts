export type SolidBackground = {
  id: number
  color: string
  alpha: number
}

export type Shadow = {
  id: number
  name: string // move name here, it's already in the DB schema

  offsetX: number
  offsetY: number
  blur: number
  color: string
  alpha: number
}

export type ShadowPreset = {
  name: string
  shadow: Shadow
}
export type Border = {
  id: number
  color: string
  radius: number
  width: number
}

export type Preset = {
  id: number
  name: string
  solidBackgrounds: SolidBackground[]
  shadows: Shadow[]
  borders: Border[]
}

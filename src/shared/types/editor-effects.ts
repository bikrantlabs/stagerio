export type Color = {
  hex: string
  alpha: number
}

export type SolidBackground = {
  id?: number
  color: string
  alpha: number
}

export type Shadow = {
  id?: number
  name: string
  offsetX: number
  offsetY: number
  blur: number
  color: string
  alpha: number
}

export type Border = {
  id?: number
  color: string
  radius: number
  width: number
}

export type Preset = {
  id: number
  name: string
  solidBackground: SolidBackground
  border: Border
  shadow: Shadow
  padding: number
}

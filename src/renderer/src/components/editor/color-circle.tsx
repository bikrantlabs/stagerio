import type { Color } from '@shared/types/editor-effects'
import { cn } from '@renderer/utils'

export const ColorCircle = ({ color, isActive }: { color: Color; isActive: boolean }) => {
  return (
    <span
      className={cn(
        `h-8 w-8 rounded-full inline-block`,
        isActive ? 'outline-2 outline-offset-2' : ''
      )}
      style={{ backgroundColor: color.hex, opacity: color.alpha, outlineColor: color.hex }}
    ></span>
  )
}

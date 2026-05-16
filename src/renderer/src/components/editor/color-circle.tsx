import { SOLID_COLOR } from '@renderer/store/editor/types'
import { cn } from '@renderer/utils'

export const ColorCircle = ({ color, isActive }: { color: SOLID_COLOR; isActive: boolean }) => {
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

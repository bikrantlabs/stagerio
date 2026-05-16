import { useEditorStore } from '@renderer/store/editor/editor.store'
import { Input } from '../ui/input'
import { ColorPicker } from '../ui/color-picker'
import { Tooltip, TooltipTrigger } from '../ui/tooltip'
import { TooltipContent } from '../ui/tooltop'
import { Label } from '../ui/label'
import { cn } from '@renderer/utils'
import { ColorCircle } from './color-circle'

export function ShadowControl() {
  const savedShadowColors = useEditorStore((state) => state.savedShadowColors)

  const addShadowColor = useEditorStore((state) => state.addShadowColor)

  const setShadow = useEditorStore((state) => state.setShadow)
  const shadow = useEditorStore((state) => state.shadow)
  const shadowEnabled = useEditorStore((state) => state.shadowEnabled)

  if (!shadowEnabled) return null

  return (
    <div className="relative border rounded p-2 bg-card">
      <div
        className={cn(
          'shadow-overlay absolute inset-0 bg-primary/10 hidden rounded pointer-events-none transition-all',
          !shadowEnabled && 'block'
        )}
      ></div>
      <div className="flex flex-wrap mb-2 gap-2">
        {savedShadowColors.map((color) => (
          <Tooltip key={color.hex + color.alpha} disabled={!shadowEnabled}>
            <TooltipTrigger
              disabled={!shadowEnabled}
              onClick={() => setShadow({ ...shadow, color: color.hex, alpha: color.alpha })}
            >
              <ColorCircle
                color={color}
                isActive={color.hex === shadow.color && color.alpha === shadow.alpha}
              />
            </TooltipTrigger>
            <TooltipContent>
              <p>{`${color.hex} - ${Math.round(color.alpha * 100)}%`}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
      <div className="">
        <div className="flex gap-2 my-4">
          <div className="space-y-2">
            <Label htmlFor="x-offset">X Offset</Label>
            <Input
              disabled={!shadowEnabled}
              id="x-offset"
              min={0}
              className=""
              value={shadow.offsetX}
              type="number"
              onChange={(e) => setShadow({ ...shadow, offsetX: Number(e.target.value) })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="y-offset">Y Offset</Label>
            <Input
              disabled={!shadowEnabled}
              id="y-offset"
              min={0}
              className=""
              value={shadow.offsetY}
              type="number"
              onChange={(e) => setShadow({ ...shadow, offsetY: Number(e.target.value) })}
            />
          </div>
        </div>
        <div className="space-y-2 mb-4">
          <Label htmlFor="blur">Shadow Blur</Label>
          <Input
            disabled={!shadowEnabled}
            id="blur"
            min={0}
            className=""
            value={shadow.blur}
            type="number"
            onChange={(e) => setShadow({ ...shadow, blur: Number(e.target.value) })}
          />
        </div>
        <ColorPicker
          disabled={!shadowEnabled}
          triggerClassName="flex w-full flex-1"
          value={{ hex: shadow.color, alpha: shadow.alpha }}
          onChange={(swatch) => setShadow({ ...shadow, color: swatch.hex, alpha: swatch.alpha })}
          onSave={(color) => addShadowColor(color)}
        />
      </div>
    </div>
  )
}

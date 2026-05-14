import { useEditorStore } from '@renderer/store/editor/editor.store'
import { Input } from '../ui/input'
import { ColorPicker } from '../ui/color-picker'
import { Tooltip, TooltipTrigger } from '../ui/tooltip'
import { TooltipContent } from '../ui/tooltop'
import { Label } from '../ui/label'

export function ShadowControl() {
  const savedShadowColors = useEditorStore((state) => state.savedShadowColors)

  const addShadowColor = useEditorStore((state) => state.addShadowColor)

  const setShadow = useEditorStore((state) => state.setShadow)
  const shadow = useEditorStore((state) => state.shadow)

  //   const offsetX = useEditorStore(state=>state.sha)

  return (
    <div className="border rounded p-2 bg-card">
      <div className="flex flex-wrap mb-2 gap-2">
        {savedShadowColors.map((color) => (
          <Tooltip key={color.hex + color.alpha}>
            <TooltipTrigger
              style={{ backgroundColor: color.hex, opacity: color.alpha }}
              className="h-8 w-8 rounded-full"
              onClick={() => setShadow({ ...shadow, color })}
            ></TooltipTrigger>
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
              id="x-offset"
              min={0}
              className=""
              value={shadow.x}
              type="number"
              onChange={(e) => setShadow({ ...shadow, x: Number(e.target.value) })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="y-offset">Y Offset</Label>
            <Input
              id="y-offset"
              min={0}
              className=""
              value={shadow.y}
              type="number"
              onChange={(e) => setShadow({ ...shadow, y: Number(e.target.value) })}
            />
          </div>
        </div>
        <div className="space-y-2 mb-4">
          <Label htmlFor="blur">Shadow Blur</Label>
          <Input
            id="blur"
            min={0}
            className=""
            value={shadow.blur}
            type="number"
            onChange={(e) => setShadow({ ...shadow, blur: Number(e.target.value) })}
          />
        </div>
        <ColorPicker
          triggerClassName="flex w-full flex-1"
          value={shadow.color}
          onChange={(swatch) => setShadow({ ...shadow, color: swatch })}
          onSave={(color) => addShadowColor(color)}
        />
      </div>
    </div>
  )
}

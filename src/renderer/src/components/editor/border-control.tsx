import { useEditorStore } from '@renderer/store/editor/editor.store'
import { Input } from '../ui/input'
import { ColorPicker } from '../ui/color-picker'
import { Tooltip, TooltipTrigger } from '../ui/tooltip'
import { TooltipContent } from '../ui/tooltop'
import { Label } from '../ui/label'
import { ColorCircle } from './color-circle'

export function BorderControl() {
  const imageBorderRadius = useEditorStore((state) => state.imageBorderRadius)
  const setImageBorderRadius = useEditorStore((state) => state.setImageBorderRadius)
  const savedBorderColors = useEditorStore((state) => state.savedBorderColors)
  const setBorderColor = useEditorStore((state) => state.setBorderColor)
  const addBorderColor = useEditorStore((state) => state.addBorderColor)
  const borderColor = useEditorStore((state) => state.borderColor)
  const borderWidth = useEditorStore((state) => state.borderWidth)
  const setBorderWidth = useEditorStore((state) => state.setBorderWidth)
  const borderEnabled = useEditorStore((state) => state.borderEnabled)

  if (!borderEnabled) return null

  return (
    <div className="border rounded p-2 bg-card">
      <div className="flex flex-wrap mb-2 gap-2">
        {savedBorderColors.map((color) => (
          <Tooltip key={color.hex + color.alpha}>
            <TooltipTrigger onClick={() => setBorderColor(color)}>
              <ColorCircle
                color={color}
                isActive={color.hex === borderColor.hex && color.alpha === borderColor.alpha}
              />
              {/* <button></button> */}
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
            <Label htmlFor="border-radius">Border Radius</Label>
            <Input
              id="border-radius"
              min={0}
              className=""
              value={imageBorderRadius}
              type="number"
              onChange={(e) => setImageBorderRadius(Number(e.target.value))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="border-width">Border Width</Label>
            <Input
              id="border-width"
              min={0}
              className=""
              value={borderWidth}
              type="number"
              onChange={(e) => setBorderWidth(Number(e.target.value))}
            />
          </div>
        </div>
        <ColorPicker
          triggerClassName="flex w-full flex-1"
          value={borderColor}
          onChange={(swatch) => setBorderColor(swatch)}
          onSave={(color) => addBorderColor(color)}
          hideAlphaPicker
        />
      </div>
    </div>
  )
}

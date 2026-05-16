import { useEditorStore } from '@renderer/store/editor/editor.store'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip'
import { ColorPicker } from '../ui/color-picker'
import { ColorCircle } from './color-circle'

export function BackgroundColorTabs() {
  const backgroundEnabled = useEditorStore((state) => state.backgroundEnabled)

  if (!backgroundEnabled) return null
  return (
    <Tabs defaultValue="solid" className="w-full">
      <TabsList className={'w-full mb-2'}>
        <TabsTrigger value="solid">Solid</TabsTrigger>
        <TabsTrigger value="gradient">Gradient</TabsTrigger>
        <TabsTrigger value="image">Image</TabsTrigger>
      </TabsList>
      <TabsContent value="solid">
        <span className="font-medium text-sidebar-foreground/70">Saved Backgrounds</span>
        <SolidBackgroundColor />
      </TabsContent>
      <TabsContent value="gradient">Make changes to your gradient background here.</TabsContent>
      <TabsContent value="image">Make changes to your image background here.</TabsContent>
    </Tabs>
  )
}

function SolidBackgroundColor() {
  const savedBackgroundSwatches = useEditorStore((state) => state.savedBackgroundSwatches)
  const addBackgroundSwatch = useEditorStore((state) => state.addBackgroundSwatch)
  const setActiveBackgroundSwatch = useEditorStore((state) => state.setActiveBackgroundSwatch)
  const activeBackgroundSwatch = useEditorStore((state) => state.activeBackgroundSwatch)
  return (
    <div className="border rounded p-2 bg-card">
      <div className="flex flex-wrap mb-2 gap-2">
        {savedBackgroundSwatches.map((swatch) => (
          <Tooltip key={swatch.color + swatch.alpha}>
            <TooltipTrigger onClick={() => setActiveBackgroundSwatch(swatch)}>
              <ColorCircle
                color={{ hex: swatch.color, alpha: swatch.alpha }}
                isActive={
                  swatch.color === activeBackgroundSwatch.color &&
                  swatch.alpha === activeBackgroundSwatch.alpha
                }
              />
            </TooltipTrigger>
            <TooltipContent>
              <p>{`${swatch.color} - ${Math.round(swatch.alpha * 100)}%`}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
      <ColorPicker
        triggerClassName="w-full"
        value={{ hex: activeBackgroundSwatch.color, alpha: activeBackgroundSwatch.alpha }}
        onChange={(color) => setActiveBackgroundSwatch({ color: color.hex, alpha: color.alpha })}
        onSave={(color) => addBackgroundSwatch({ color: color.hex, alpha: color.alpha })}
      />
    </div>
  )
}

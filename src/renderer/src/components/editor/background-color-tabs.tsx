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
        {savedBackgroundSwatches.map((color) => (
          <Tooltip key={color.hex + color.alpha}>
            <TooltipTrigger onClick={() => setActiveBackgroundSwatch(color)}>
              <ColorCircle
                color={color}
                isActive={
                  color.hex === activeBackgroundSwatch.hex &&
                  color.alpha === activeBackgroundSwatch.alpha
                }
              />
              {/* <button></button> */}
            </TooltipTrigger>
            <TooltipContent>
              <p>{`${color.hex} - ${Math.round(color.alpha * 100)}%`}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
      <ColorPicker
        triggerClassName="w-full"
        value={activeBackgroundSwatch}
        onChange={(swatch) => setActiveBackgroundSwatch(swatch)}
        onSave={(color) => addBackgroundSwatch(color)}
      />
    </div>
  )
}

import { useEditorStore } from '@renderer/store/editor.store'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip'
import { ColorPicker } from '../ui/color-picker'

export function BackgroundColorTabs() {
  return (
    <Tabs defaultValue="solid" className="w-full">
      <TabsList className={'w-full'}>
        <TabsTrigger value="solid">Solid</TabsTrigger>
        <TabsTrigger value="gradient">Gradient</TabsTrigger>
        <TabsTrigger value="image">Image</TabsTrigger>
      </TabsList>
      <TabsContent value="solid">
        <span className="font-semibold">Saved</span>
        <SolidBackgroundColor />
      </TabsContent>
      <TabsContent value="gradient">Make changes to your gradient background here.</TabsContent>
      <TabsContent value="image">Make changes to your image background here.</TabsContent>
    </Tabs>
  )
}

function SolidBackgroundColor() {
  const savedSwatches = useEditorStore((state) => state.savedSwatches)
  const addSwatch = useEditorStore((state) => state.saveSwatch)
  return (
    <div className="border  rounded p-2 bg-card">
      <div className="flex flex-wrap mb-2 gap-2">
        {savedSwatches.map((color) => (
          <Tooltip key={color.hex + color.alpha}>
            <TooltipTrigger>
              <div
                style={{ backgroundColor: color.hex, opacity: color.alpha }}
                className="h-8 w-8 rounded-full"
              ></div>
            </TooltipTrigger>
            <TooltipContent>
              <p>{`${color.hex} - ${Math.round(color.alpha * 100)}%`}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
      <ColorPicker triggerClassName="w-full" onSave={(color) => addSwatch(color)} />
    </div>
  )
}

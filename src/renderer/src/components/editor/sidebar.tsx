import { HouseIcon, PlusIcon } from '@phosphor-icons/react'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem
} from '@renderer/components/ui/sidebar/sidebar'
import { Link } from 'react-router'
import { Button } from '../ui/button'
import { BackgroundColorTabs } from './background-color-tabs'
import { PaddingControl } from './padding-control'
import { BorderControl } from './border-control'
import { ShadowControl } from './shadow-control'
import { Switch } from '../ui/switch'
import { useEditorStore } from '@renderer/store/editor/editor.store'

export function EditorSidebar(): React.JSX.Element {
  const backgroundEnabled = useEditorStore((state) => state.backgroundEnabled)
  const setEnableBackground = useEditorStore((state) => state.setEnableBackground)

  const borderEnabled = useEditorStore((state) => state.borderEnabled)
  const setBorderEnabled = useEditorStore((state) => state.setBorderEnabled)

  const shadowEnabled = useEditorStore((state) => state.shadowEnabled)
  const setShadowEnabled = useEditorStore((state) => state.setShadowEnabled)
  const presets = useEditorStore((state) => state.presets)
  console.log(presets)
  return (
    <Sidebar>
      <SidebarContent>
        {/* Home */}
        <SidebarGroup>
          <SidebarGroupLabel>
            <Link to="/">
              <Button variant="outline">
                <HouseIcon className="size-4" />
                Home
              </Button>
            </Link>
          </SidebarGroupLabel>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel className="font-semibold text-foreground">
            <span>Presets</span>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            {presets.length === 0 ? (
              <div className="border p-4 rounded border-dashed ">
                <p className="text-center">No presets found</p>
                <Button variant="outline" size="sm" className="w-full mx-auto mt-2">
                  <PlusIcon className="size-3 stroke-[1.5]" /> Create Preset
                </Button>
              </div>
            ) : (
              presets.map((preset) => <div key={preset.id}>{'preset.name'}</div>)
            )}
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Backgrounds */}
        <SidebarGroup>
          <SidebarGroupLabel className="font-semibold text-foreground flex items-center justify-between">
            <span>Backgrounds</span>
            <Switch checked={backgroundEnabled} onCheckedChange={setEnableBackground} />
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <BackgroundColorTabs />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Padding */}
        <SidebarGroup>
          <SidebarGroupLabel className="font-semibold text-foreground">
            <span>Padding</span>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <PaddingControl />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        {/* Borders */}
        <SidebarGroup>
          <SidebarGroupLabel className="font-semibold text-foreground flex items-center justify-between">
            <span>Borders</span>
            <Switch checked={borderEnabled} onCheckedChange={setBorderEnabled} />
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <BorderControl />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Shadow */}
        <SidebarGroup>
          <SidebarGroupLabel className="font-semibold text-foreground flex items-center justify-between">
            <span>Shadows</span>
            <Switch checked={shadowEnabled} onCheckedChange={setShadowEnabled} />
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <ShadowControl />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}

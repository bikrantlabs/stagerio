import { HouseIcon } from '@phosphor-icons/react'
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

export function EditorSidebar(): React.JSX.Element {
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

        {/* Backgrounds */}
        <SidebarGroup>
          <SidebarGroupLabel className="font-semibold text-foreground">
            <span>Backgrounds</span>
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
          <SidebarGroupLabel className="font-semibold text-foreground">
            <span>Borders</span>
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
          <SidebarGroupLabel className="font-semibold text-foreground">
            <span>Shadows</span>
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

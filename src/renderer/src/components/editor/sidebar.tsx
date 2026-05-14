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

export function EditorSidebar(): React.JSX.Element {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel
          //   className={cn(activeFolder.folderPath === defaultAllFolder.folderPath && 'bg-accent')}
          >
            <Link to="/">
              <Button variant="outline">
                <HouseIcon className="size-4" />
                Home
              </Button>
            </Link>
          </SidebarGroupLabel>
          <SidebarGroupLabel
            className="font-semibold text-foreground"
            //   className={cn(activeFolder.folderPath === defaultAllFolder.folderPath && 'bg-accent')}
          >
            <span>Backgrounds</span>
          </SidebarGroupLabel>
          <SidebarMenuItem>
            <BackgroundColorTabs />
          </SidebarMenuItem>

          <SidebarGroupContent>
            <SidebarMenu></SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}

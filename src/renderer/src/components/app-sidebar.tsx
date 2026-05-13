import { FolderIcon } from '@phosphor-icons/react'

import { FolderData } from '@shared/types/dto/folder.types'

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from '@renderer/components/ui/sidebar/sidebar'

interface AppSidebarProps {
  folders?: FolderData[]
}

export function AppSidebar({ folders = [] }: AppSidebarProps): React.JSX.Element {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Watching Folders</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {folders.map((folder) => (
                <SidebarMenuItem key={folder.id}>
                  <SidebarMenuButton>
                    <FolderIcon className="size-4" />

                    <span className="truncate">{folder.folderName}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}

              {folders.length === 0 && (
                <div className="px-2 py-1 text-sm text-muted-foreground">No folders added</div>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}

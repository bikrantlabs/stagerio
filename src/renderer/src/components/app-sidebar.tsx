import { FolderPlusIcon, FolderSimplePlusIcon } from '@phosphor-icons/react'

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
import { Badge } from './ui/badge'
import { defaultAllFolder, useFolderStore } from '@renderer/store/folder.store'
import { cn } from '@renderer/utils'
import { useHandleSelectFolder } from '@renderer/hooks/use-handle-select-folder'
import { Button } from './ui/button'
import { FolderSimpleIcon } from '@phosphor-icons/react/dist/ssr'

export function AppSidebar(): React.JSX.Element {
  const activeFolder = useFolderStore((state) => state.activeFolder)
  const setActiveFolder = useFolderStore((state) => state.setActiveFolder)
  const folders = useFolderStore((state) => state.folders)
  const totalImages = useFolderStore((state) => state.totalImages)
  const { handleSelectFolder } = useHandleSelectFolder()
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenuItem onClick={() => setActiveFolder(defaultAllFolder)}>
            <SidebarMenuButton
              className={cn(activeFolder.folderPath === defaultAllFolder.folderPath && 'bg-accent')}
            >
              <FolderSimpleIcon className="size-4" />

              <div className="flex justify-between w-full">
                <span className="truncate">{'All'}</span>
                <Badge variant={'outline'}> {totalImages}</Badge>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarGroupLabel className="flex justify-between items-center">
            <span>Watching Folders</span>
            {folders.length >= 1 ? (
              <button onClick={handleSelectFolder}>
                <FolderSimplePlusIcon className="size-4" />
              </button>
            ) : (
              ''
            )}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {folders.map((folder) => (
                <SidebarMenuItem key={folder.id} onClick={() => setActiveFolder(folder)}>
                  <SidebarMenuButton
                    className={cn(activeFolder.folderPath === folder.folderPath && 'bg-accent')}
                  >
                    <FolderSimpleIcon className="size-4" />

                    <div className="flex justify-between w-full">
                      <span className="truncate">{folder.folderName}</span>
                      <Badge variant={'outline'}> {folder.totalImages}</Badge>
                    </div>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}

              {folders.length === 0 && (
                <Button variant="outline" onClick={handleSelectFolder}>
                  <FolderPlusIcon className="size-4" />
                  Add Folder
                </Button>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}

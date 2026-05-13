import { FolderData } from '@shared/types/dto/folder.types'
import { useEffect, useState } from 'react'

import { Button } from './components/ui/button'

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger
} from '@renderer/components/ui/sidebar/sidebar'

import { AppSidebar } from './components/app-sidebar'

import { resetDb } from './services/db.service'
import { getWatchingFolders, selectFolder } from './services/folder.service'

function App(): React.JSX.Element {
  const [folderPath, setFolderPath] = useState<string | undefined>(undefined)

  const [allFolders, setAllFolders] = useState<FolderData[] | undefined>(undefined)

  const handleSelectFolder = async (): Promise<void> => {
    const response = await selectFolder()

    if (!response.ok) {
      setFolderPath(response.error.message)
      return
    }

    setFolderPath(response.data.folderData.folderPath)
  }

  useEffect(() => {
    const fetchWatchingFolders = async () => {
      const response = await getWatchingFolders()

      if (response.ok) {
        setAllFolders(response.data)
      }
    }

    fetchWatchingFolders()
  }, [])

  const handleResetDb = async () => {
    await resetDb()
  }

  return (
    <SidebarProvider>
      <AppSidebar folders={allFolders} />

      <SidebarInset>
        <div className="flex items-center gap-2 border-b p-4">
          <SidebarTrigger />

          <Button onClick={handleSelectFolder}>Select Folder</Button>

          <Button onClick={handleResetDb}>Reset DB</Button>
        </div>

        <div className="p-4">
          <pre>{allFolders && JSON.stringify(allFolders, null, 2)}</pre>

          {folderPath && <p className="mt-4">Selected: {folderPath}</p>}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default App

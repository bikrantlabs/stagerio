import { useEffect } from 'react'

import { Button } from './components/ui/button'

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger
} from '@renderer/components/ui/sidebar/sidebar'

import { AppSidebar } from './components/app-sidebar'

import { resetDb } from './services/db.service'
import { getWatchingFolders } from './services/folder.service'
import { useFolderStore } from './store/folder.store'

function App(): React.JSX.Element {
  const addFolder = useFolderStore((state) => state.addFolder)
  const allFolders = useFolderStore((state) => state.folders)

  useEffect(() => {
    const fetchWatchingFolders = async () => {
      const response = await getWatchingFolders()

      if (response.ok) response.data.map((folder) => addFolder(folder))
    }

    fetchWatchingFolders()
  }, [])

  const handleResetDb = async () => {
    await resetDb()
  }

  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset>
        <div className="flex items-center gap-2 border-b p-4">
          <SidebarTrigger />

          <Button onClick={handleResetDb}>Reset DB</Button>
        </div>

        <div className="p-4">
          <pre>{allFolders && JSON.stringify(allFolders, null, 2)}</pre>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default App

import { useEffect } from 'react'

import { Button } from './components/ui/button'

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger
} from '@renderer/components/ui/sidebar/sidebar'

import { AppSidebar } from './components/app-sidebar'

import { ImageGrid } from './components/image-grid'
import { resetDb } from './services/db.service'
import { getAllFolders } from './services/folder.service'
import { clearThumbnailCache } from './services/thumbnail-cache'
import { useGalleryStore } from './store'
import { useFolderStore } from './store/folder.store'

function App(): React.JSX.Element {
  const setFolders = useFolderStore((state) => state.setFolders)
  const setImages = useGalleryStore((state) => state.setImages)

  useEffect(() => {
    const fetchAllFolders = async () => {
      const response = await getAllFolders()
      if (response.ok) {
        setFolders(response.data)
      }
    }

    fetchAllFolders()
  }, [setFolders])

  const handleResetDb = async () => {
    await resetDb()
    clearThumbnailCache()
    setFolders([])
    setImages([])
  }

  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset>
        <div className="flex items-center gap-2 p-4 w-fit">
          <SidebarTrigger />

          <Button onClick={handleResetDb}>Reset DB</Button>
        </div>

        <div className="border-t">
          <ImageGrid />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default App

import { useEffect, useState } from 'react'

import { Button } from './components/ui/button'

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger
} from '@renderer/components/ui/sidebar/sidebar'

import { AppSidebar } from './components/app-sidebar'

import { resetDb } from './services/db.service'
import { getAllFolders } from './services/folder.service'
import { useFolderStore } from './store/folder.store'
import { useGalleryStore } from './store'
import { ImageGrid } from './components/image-grid'
import { clearThumbnailCache } from './services/thumbnail-cache'
import { ImageView } from './components/image-view'
import { getImageIdFromPath } from './services/router'

function App(): React.JSX.Element {
  const setFolders = useFolderStore((state) => state.setFolders)
  const setImages = useGalleryStore((state) => state.setImages)
  const [pathname, setPathname] = useState(window.location.pathname)

  useEffect(() => {
    const handleLocationChange = () => {
      setPathname(window.location.pathname)
    }

    window.addEventListener('popstate', handleLocationChange)
    return () => window.removeEventListener('popstate', handleLocationChange)
  }, [])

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

  const imageId = getImageIdFromPath(pathname)

  if (imageId) {
    return <ImageView imageId={imageId} />
  }

  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset>
        <div className="flex items-center gap-2 border-b p-4">
          <SidebarTrigger />

          <Button onClick={handleResetDb}>Reset DB</Button>
        </div>

        <div>
          <ImageGrid />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default App

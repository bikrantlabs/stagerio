import { useParams } from 'react-router'
import { ImageView } from './components/image-view'
import { SidebarInset, SidebarProvider, SidebarTrigger } from './components/ui/sidebar/sidebar'
import { EditorSidebar } from './components/editor/sidebar'

export default function EditingPage() {
  // Extract the imageId from the URL using useParams
  const { imageId } = useParams<{ imageId: string }>()

  const toNumber = Number(imageId)

  if (!imageId || isNaN(toNumber)) {
    return <div>RENDER NOT FOUND PAGE</div>
  }

  return (
    <SidebarProvider>
      <EditorSidebar />

      <SidebarInset>
        <div className="flex flex-col h-screen">
          <div className="flex items-center gap-2  p-4 w-auto">
            <SidebarTrigger />
          </div>

          <div className="border-t flex flex-1 min-h-0 min-w-0">
            <ImageView imageId={toNumber} />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

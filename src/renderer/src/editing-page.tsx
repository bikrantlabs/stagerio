import { CommandIcon } from '@phosphor-icons/react'
import { useEffect, useRef } from 'react'
import { useParams } from 'react-router'
import type { CanvasHandle } from './components/editor/canvas'
import { EditorSidebar } from './components/editor/sidebar'
import { ImageView } from './components/image-view'
import { Button } from './components/ui/button'
import { SidebarInset, SidebarProvider, SidebarTrigger } from './components/ui/sidebar/sidebar'
import { editorService } from './services/editor.service'
import { useEditorStore } from './store/editor/editor.store'
export default function EditingPage() {
  const { imageId } = useParams<{ imageId: string }>()
  const canvasRef = useRef<CanvasHandle>(null)
  const toNumber = Number(imageId)
  const loadPresets = useEditorStore((state) => state.loadPresets)
  const selectPreset = useEditorStore((state) => state.selectPreset)
  const loadLibraryData = useEditorStore((state) => state.loadLibraryData)

  useEffect(() => {
    async function initEditor() {
      const [presetsRes, bgsRes, bordersRes, shadowsRes] = await editorService.getEditorEffects()

      if (bgsRes.ok && bordersRes.ok && shadowsRes.ok) {
        loadLibraryData(bgsRes.data, bordersRes.data, shadowsRes.data)
      }

      if (presetsRes.ok) {
        loadPresets(presetsRes.data)
        if (presetsRes.data.length > 0) {
          selectPreset(presetsRes.data[0].id)
        }
      } else {
        console.error('Failed to load presets:', presetsRes.error)
      }
    }
    initEditor()
  }, [loadPresets, selectPreset, loadLibraryData])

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
            <div className="flex items-center ml-auto gap-4">
              <Button onClick={() => canvasRef.current?.exportImage()}>
                Export
                <kbd className="flex items-center">
                  <CommandIcon className="size-4" />E
                </kbd>
              </Button>
              <Button onClick={() => canvasRef.current?.copyImage()} variant="outline">
                Copy
                <kbd className="flex items-center">
                  <CommandIcon className="size-4" />C
                </kbd>
              </Button>
            </div>
          </div>

          <div className="border-t flex flex-1 min-h-0 min-w-0 editing-area-container">
            <ImageView ref={canvasRef} imageId={toNumber} />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

// Editing Page:
import { useParams } from 'react-router'
import { ImageView } from './components/image-view'
import { SidebarInset, SidebarProvider, SidebarTrigger } from './components/ui/sidebar/sidebar'
import { EditorSidebar } from './components/editor/sidebar'
import { useEffect } from 'react'
import { useEditorStore } from './store/editor/editor.store'
import { editorService } from './services/editor.service'
import { Button } from './components/ui/button'

export default function EditingPage() {
  const { imageId } = useParams<{ imageId: string }>()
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
            <Button onClick={(data) => editorService.exportImage()}>Export Image</Button>
          </div>

          <div className="border-t flex flex-1 min-h-0 min-w-0 editing-area-container">
            <ImageView imageId={toNumber} />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}


## Image View:
import { getImage } from '@renderer/services/gallery.service'
import { useGalleryStore } from '@renderer/store'
import { useEditorStore } from '@renderer/store/editor/editor.store'
import { forwardRef, useEffect, useState } from 'react'
import { Canvas, type CanvasHandle } from './editor/canvas'

export const ImageView = forwardRef<CanvasHandle, { imageId: number; onExportImage?: (dataUrl: string) => void }>(
  function ImageView({ imageId, onExportImage }, ref) {
  const cachedImage = useGalleryStore((state) => state.images.find((image) => image.id === imageId))
  const activeEditingImage = useEditorStore((state) => state.activeEditingImage)
  const setActiveEditingImage = useEditorStore((state) => state.setActiveEditingImage)

  const [isLoading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (cachedImage) {
      console.log('Cached image found', cachedImage)
      setActiveEditingImage(cachedImage)
      return
    }

    let ignore = false

    const loadImage = async () => {
      setLoading(true)
      setError(null)

      const response = await getImage(imageId)
      if (ignore) return

      if (response.ok && response.data) {
        setActiveEditingImage(response.data)
      } else if (response.ok) {
        setError('Image not found')
      } else {
        setError(response.error.message)
      }

      setLoading(false)
    }

    loadImage()

    return () => {
      ignore = true
    }
  }, [cachedImage, imageId, setActiveEditingImage])

  return (
    <div className="flex flex-col flex-1 min-h-0 min-w-0 p-4">
      {isLoading && <div className="text-sm text-muted-foreground">Loading image...</div>}

      {!isLoading && error && <div className="text-sm text-destructive">{error}</div>}

      {activeEditingImage && (
        <div className="relative flex flex-1 min-h-0 min-w-0 rounded-md p-4">
          <Canvas ref={ref} onExportImage={onExportImage} />
        </div>
      )}
    </div>
  )
  })

## Canvas.tsx
import { useContainerSize } from '@renderer/hooks/use-container.size'
import { useImageLayout } from '@renderer/hooks/use-image-layout'
import { useShortcuts } from '@renderer/hooks/use-keyboard'
import { useEditorStore } from '@renderer/store/editor/editor.store'
import { toFileUrl } from '@renderer/utils'
import { base64ToBlob } from '@renderer/utils/base64-to-blob'
import Konva from 'konva'
import { forwardRef, useImperativeHandle, useMemo, useRef } from 'react'
import { Image, Layer, Rect, Stage } from 'react-konva'
import { toast } from 'sonner'
import useImage from 'use-image'

export interface CanvasHandle {
  exportImage: () => void
}

export const Canvas = forwardRef<CanvasHandle, { onExportImage?: (dataUrl: string) => void }>(
  function Canvas({ onExportImage }, ref) {
    const activeImage = useEditorStore((state) => state.activeEditingImage)
    const activeBackgroundSwatch = useEditorStore((state) => state.activeBackgroundSwatch)
    const PADDING = useEditorStore((state) => state.padding)
    const borderColor = useEditorStore((state) => state.borderColor)
    const borderRadius = useEditorStore((state) => state.imageBorderRadius)
    const borderWidth = useEditorStore((state) => state.borderWidth)
    const shadow = useEditorStore((state) => state.shadow)
    const backgroundEnabled = useEditorStore((state) => state.backgroundEnabled)
    const borderEnabled = useEditorStore((state) => state.borderEnabled)
    const shadowEnabled = useEditorStore((state) => state.shadowEnabled)
    const stageRef = useRef<Konva.Stage>(null)
    const layerRef = useRef<Konva.Layer>(null)

    const imageUrl = useMemo(() => (activeImage ? toFileUrl(activeImage.path) : ''), [activeImage])
    const [image] = useImage(imageUrl, 'anonymous')

    const { measuredRef, containerSize } = useContainerSize()
    const { stageWidth, stageHeight, imageWidth, imageHeight, offsetX, offsetY } = useImageLayout(
      activeImage ?? null,
      containerSize
    )
    const copyImageToClipboard = async () => {
      const stage = stageRef.current
      if (!stage) return

      try {
        const dataUrl = stage.toDataURL({
          pixelRatio: 2,
          x: offsetX - PADDING,
          y: offsetY - PADDING,
          width: imageWidth + PADDING * 2,
          height: imageHeight + PADDING * 2
        }) // pixelRatio: 2 for retina quality

        const blob = base64ToBlob(dataUrl)

        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
        toast.success('Image copied to clipboard')
        console.log('✅ Image copied to clipboard')
      } catch (err) {
        toast.error('Failed to copy image')
        console.error('❌ Failed to copy image:', err)
      }
    }

    function handleExportImage() {
      const stage = stageRef.current
      if (!stage) return
      const dataUrl = stage.toDataURL({
        pixelRatio: 2,
        x: offsetX - PADDING,
        y: offsetY - PADDING,
        width: imageWidth + PADDING * 2,
        height: imageHeight + PADDING * 2
      })

      onExportImage?.(dataUrl)
    }

    useShortcuts({
      'copy-image': copyImageToClipboard
    })

    useImperativeHandle(ref, () => ({
      exportImage: handleExportImage
    }))

    if (!activeImage) return <div>Image not found</div>

    return (
      <div ref={measuredRef} style={{ position: 'absolute', inset: 0 }}>
        {image && stageWidth > 0 && stageHeight > 0 && (
          <Stage ref={stageRef} width={stageWidth} height={stageHeight}>
            <Layer ref={layerRef}>
              <Rect
                x={offsetX - PADDING}
                y={offsetY - PADDING}
                width={imageWidth + PADDING * 2}
                height={imageHeight + PADDING * 2}
                fill={activeBackgroundSwatch.color}
                opacity={activeBackgroundSwatch.alpha}
                visible={backgroundEnabled}
              />
              <Image
                cornerRadius={borderRadius}
                shadowColor={shadow.color}
                shadowBlur={shadow.blur}
                shadowOffset={{ x: shadow.offsetX, y: shadow.offsetY }}
                shadowOpacity={shadow.alpha}
                stroke={borderColor.hex}
                shadowEnabled={shadowEnabled}
                strokeWidth={borderEnabled ? borderWidth : 0}
                x={offsetX}
                y={offsetY}
                image={image}
                width={imageWidth}
                height={imageHeight}
              />
            </Layer>
          </Stage>
        )}
      </div>
    )
  }
)

## Editor Service(That calls ipc api)
export const editorService = {
  getEditorEffects() {
    return Promise.all([
      window.api.getPresets(),
      window.api.getSolidBackgrounds(),
      window.api.getBorders(),
      window.api.getShadows()
    ])
    //return await windowapi.
  },
  exportImage(dataUrl: string) {
    window.api.exportImage(dataUrl)
  }
}


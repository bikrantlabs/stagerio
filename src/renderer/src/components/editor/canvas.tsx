import { useContainerSize } from '@renderer/hooks/use-container.size'
import { useImageLayout } from '@renderer/hooks/use-image-layout'
import { useShortcuts } from '@renderer/hooks/use-keyboard'
import { editorService } from '@renderer/services/editor.service'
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
  copyImage: () => void
}

export const Canvas = forwardRef<CanvasHandle>(function Canvas({}, ref) {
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

  async function handleExportImage() {
    console.log('Handling image export')
    const stage = stageRef.current
    if (!stage) return
    const dataUrl = stage.toDataURL({
      pixelRatio: 2,
      x: offsetX - PADDING,
      y: offsetY - PADDING,
      width: imageWidth + PADDING * 2,
      height: imageHeight + PADDING * 2
    })
    const res = await editorService.exportImage(dataUrl)
    if (!res.ok) {
      toast.error('Error while exporting image')
    } else {
      toast.success('Image exported to ~/Pictures/Stagerio Exports')
    }
  }

  useShortcuts({
    'copy-image': copyImageToClipboard
  })

  useImperativeHandle(ref, () => ({
    exportImage: handleExportImage,
    copyImage: copyImageToClipboard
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
})

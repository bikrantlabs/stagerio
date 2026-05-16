import { useContainerSize } from '@renderer/hooks/use-container.size'
import { useImageLayout } from '@renderer/hooks/use-image-layout'
import { useEditorStore } from '@renderer/store/editor/editor.store'
import { toFileUrl } from '@renderer/utils'
import Konva from 'konva'
import { useMemo, useRef } from 'react'
import { Image, Layer, Rect, Stage } from 'react-konva'
import useImage from 'use-image'

export function Canvas() {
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

  const imageUrl = useMemo(() => (activeImage ? toFileUrl(activeImage.path) : ''), [activeImage])
  const [image] = useImage(imageUrl)

  const { measuredRef, containerSize } = useContainerSize()
  const { stageWidth, stageHeight, imageWidth, imageHeight, offsetX, offsetY } = useImageLayout(
    activeImage ?? null,
    containerSize
  )

  if (!activeImage) return <div>Image not found</div>

  return (
    <div ref={measuredRef} style={{ position: 'absolute', inset: 0 }}>
      {image && stageWidth > 0 && stageHeight > 0 && (
        <Stage ref={stageRef} width={stageWidth} height={stageHeight}>
          <Layer>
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

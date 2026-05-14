import { useContainerSize } from '@renderer/hooks/use-container.size'
import { PADDING, useImageLayout } from '@renderer/hooks/use-image-layout'
import { useEditorStore } from '@renderer/store/editor.store'
import { toFileUrl } from '@renderer/utils'
import Konva from 'konva'
import { useMemo, useRef } from 'react'
import { Image, Layer, Rect, Stage } from 'react-konva'
import useImage from 'use-image'

export function Canvas() {
  const activeImage = useEditorStore((state) => state.activeEditingImage)
  const stageRef = useRef<Konva.Stage>(null)

  const imageUrl = useMemo(() => (activeImage ? toFileUrl(activeImage.path) : ''), [activeImage])
  const [image] = useImage(imageUrl)

  const { measuredRef, containerSize } = useContainerSize()
  const { stageWidth, stageHeight, imageWidth, imageHeight, offsetX, offsetY, scale } =
    useImageLayout(activeImage ?? null, containerSize)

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
              fill="green"
            />
            <Image
              cornerRadius={16}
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

import { useEditorStore } from '@renderer/store/editor/editor.store'
import { Input } from '../ui/input'

export function PaddingControl() {
  const PADDING = useEditorStore((state) => state.padding)
  const setPadding = useEditorStore((state) => state.setPadding)

  return (
    <Input value={PADDING} type="number" onChange={(e) => setPadding(Number(e.target.value))} />
  )
}

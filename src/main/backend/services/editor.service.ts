import { editorRepo } from '@backend/repositories/editor.repo'
import { Preset } from '@shared/types/editor-effects'

export const editorService = {
  async getPresets(): Promise<Preset[]> {
    return await editorRepo.getPresets()
  }
}

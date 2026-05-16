import { editorRepo } from '@backend/repositories/editor.repo'
import { Preset, SolidBackground, Border, Shadow } from '@shared/types/editor-effects'

export const editorService = {
  async getPresets(): Promise<Preset[]> {
    return await editorRepo.getPresets()
  },

  async getSolidBackgrounds(): Promise<SolidBackground[]> {
    return await editorRepo.getSolidBackgrounds()
  },

  async getBorders(): Promise<Border[]> {
    return await editorRepo.getBorders()
  },

  async getShadows(): Promise<Shadow[]> {
    return await editorRepo.getShadows()
  }
}

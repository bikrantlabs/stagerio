import { editorRepo } from '@backend/repositories/editor.repo'
import { DEFAULT_EXPORT_DIR } from '@lib/constants'
import { Preset, SolidBackground, Border, Shadow } from '@shared/types/editor-effects'
import fs from 'fs'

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
  },

  async exportImage(dataUrl: string): Promise<void> {
    const base64Data = dataUrl.split(',')[1]
    const buffer = Buffer.from(base64Data, 'base64')
    await fs.promises.mkdir(DEFAULT_EXPORT_DIR, { recursive: true })
    await fs.promises.writeFile(DEFAULT_EXPORT_DIR + `/edited_image_${Date.now()}.png`, buffer)
  }
}

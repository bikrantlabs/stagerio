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
    return window.api.exportImage(dataUrl)
  }
}

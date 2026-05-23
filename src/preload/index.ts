import { electronAPI } from '@electron-toolkit/preload'
import { contextBridge, ipcRenderer } from 'electron'
import { GalleryMetadataImportedPayload } from '@shared/types/dto/gallery.types'
import {} from './index'

// Custom APIs for renderer
export const api = {
  selectFolder: () => ipcRenderer.invoke('folder:select'),

  getAllFolders: () => ipcRenderer.invoke('folder:get_all_folders'),
  getAllFoldersWithImages: () => ipcRenderer.invoke('folder:get_all_folders_with_images'),

  getImagesForFolder: (folderId: number) =>
    ipcRenderer.invoke('folder:get_images_for_folder', folderId),

  getImageMetadata: (folderId: number) =>
    ipcRenderer.invoke('gallery:get_image_metadata', folderId),

  getPresets: () => ipcRenderer.invoke('editor:get_presets'),

  exportImage: (dataUrl: string) => ipcRenderer.invoke('editor:export_image', dataUrl),

  getSolidBackgrounds: () => ipcRenderer.invoke('editor:get_solid_backgrounds'),

  getBorders: () => ipcRenderer.invoke('editor:get_borders'),

  getShadows: () => ipcRenderer.invoke('editor:get_shadows'),

  getImage: (imageId: number) => ipcRenderer.invoke('gallery:get_image', imageId),

  ensureThumbnails: (imageIds: number[]) =>
    ipcRenderer.invoke('gallery:ensure_thumbnails', imageIds),

  onGalleryMetadataImported: (callback: (payload: GalleryMetadataImportedPayload) => void) => {
    const listener = (_: Electron.IpcRendererEvent, payload: GalleryMetadataImportedPayload) => {
      callback(payload)
    }

    ipcRenderer.on('gallery:metadata_imported', listener)
    return () => ipcRenderer.removeListener('gallery:metadata_imported', listener)
  },
  resetDb: () => ipcRenderer.invoke('db:reset')
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}

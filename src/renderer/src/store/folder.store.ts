import { FolderData } from '@shared/types/dto/folder.types'
import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'
export const ALL_FOLDERS = 'ALL' as const
type State = {
  totalImages: number
  folders: FolderData[]
  activeFolder: FolderData
}

export const defaultAllFolder: FolderData = {
  folderName: 'All',
  folderPath: 'all',
  id: 0,
  totalImages: 0
}

type Actions = {
  setFolders: (folders: FolderData[]) => void
  setActiveFolder: (folderPath: State['activeFolder']) => void
  addFolder: (folder: FolderData) => void
  replaceFolders: (folder: FolderData, replacedFolderIds: number[]) => void
}

export const useFolderStore = create<State & Actions>()(
  subscribeWithSelector((set) => ({
    folders: [],
    activeFolder: defaultAllFolder,
    totalImages: 0,

    setFolders: (folders) =>
      set({
        folders,
        totalImages: folders.reduce((acc, folder) => acc + folder.totalImages, 0)
      }),
    setActiveFolder: (folder) => set({ activeFolder: folder }),
    addFolder: (folder) =>
      set((state) => {
        const totalImages =
          state.folders.reduce((acc, cur) => acc + cur.totalImages, 0) + folder.totalImages
        return { folders: [...state.folders, folder], totalImages }
      }),
    replaceFolders: (folder, replacedFolderIds) =>
      set((state) => {
        const replacedIds = new Set(replacedFolderIds)
        const folders = [...state.folders.filter((item) => !replacedIds.has(item.id)), folder]
        const totalImages = folders.reduce((acc, item) => acc + item.totalImages, 0)

        return { folders, totalImages }
      })
  }))
)

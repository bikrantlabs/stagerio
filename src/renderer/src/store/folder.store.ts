import { FolderData } from '@shared/types/dto/folder.types'
import { create } from 'zustand'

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
  setActiveFolder: (folderPath: State['activeFolder']) => void
  addFolder: (folder: FolderData) => void
}

export const useFolderStore = create<State & Actions>((set) => ({
  totalImages: 0,
  folders: [],
  activeFolder: defaultAllFolder,
  setActiveFolder: (folder) => set(() => ({ activeFolder: folder })),
  addFolder: (folder) =>
    set((state) => {
      const totalImages =
        state.folders.reduce((acc, cur) => acc + cur.totalImages, 0) + folder.totalImages
      return { folders: [...state.folders, folder], totalImages }
    })
}))

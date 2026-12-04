import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface FavoritesState {
  noteIds: string[]
  toggleFavorite: (noteId: string) => void
  removeFavorite: (noteId: string) => void
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      noteIds: [],
      toggleFavorite: (noteId) =>
        set((state) => ({
          noteIds: state.noteIds.includes(noteId)
            ? state.noteIds.filter((id) => id !== noteId)
            : [...state.noteIds, noteId],
        })),
      removeFavorite: (noteId) => {
        const { noteIds } = get()
        if (noteIds.includes(noteId)) {
          set({ noteIds: noteIds.filter((id) => id !== noteId) })
        }
      },
    }),
    {
      name: 'favorites',
      partialize: ({ noteIds }) => ({ noteIds }),
    },
  ),
)

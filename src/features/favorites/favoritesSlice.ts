import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface FavoritesState {
  favoriteIds: string[]
}

const initialState: FavoritesState = {
  favoriteIds: [],
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite(state, action: PayloadAction<string>) {
      if (!state.favoriteIds.includes(action.payload)) {
        state.favoriteIds.push(action.payload)
      }
    },
    removeFavorite(state, action: PayloadAction<string>) {
      state.favoriteIds = state.favoriteIds.filter(id => id !== action.payload)
    },
    toggleFavorite(state, action: PayloadAction<string>) {
      const idx = state.favoriteIds.indexOf(action.payload)
      if (idx === -1) state.favoriteIds.push(action.payload)
      else state.favoriteIds.splice(idx, 1)
    },
  },
})

export const { addFavorite, removeFavorite, toggleFavorite } = favoritesSlice.actions
export default favoritesSlice.reducer

import { configureStore, combineReducers } from '@reduxjs/toolkit'
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist'

// redux-persist/lib/storage is CJS and breaks Vite's ESM build — use an inline adapter instead
const localStorageAdapter = {
  getItem: (key: string) => Promise.resolve(localStorage.getItem(key)),
  setItem: (key: string, value: string) => Promise.resolve(localStorage.setItem(key, value)),
  removeItem: (key: string) => Promise.resolve(localStorage.removeItem(key)),
}
import authReducer from '../features/auth/authSlice'
import bookingReducer from '../features/booking/bookingSlice'
import uiReducer from '../features/ui/uiSlice'
import favoritesReducer from '../features/favorites/favoritesSlice'
import { servicesApi } from '../services/api'

const favoritesPersistConfig = {
  key: 'favorites',
  storage: localStorageAdapter,
}

const rootReducer = combineReducers({
  auth: authReducer,
  booking: bookingReducer,
  ui: uiReducer,
  favorites: persistReducer(favoritesPersistConfig, favoritesReducer),
  [servicesApi.reducerPath]: servicesApi.reducer,
})

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(servicesApi.middleware),
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

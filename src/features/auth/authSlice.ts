import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export type UserRole = 'customer' | 'worker' | 'admin'

export interface AuthUser {
  id: string
  name: string
  email: string
  phone?: string
  avatar?: string
  role: UserRole
}

interface AuthState {
  user: AuthUser | null
  token: string | null
  role: UserRole
  isAuthenticated: boolean
}

const initialState: AuthState = {
  user: null,
  token: null,
  role: 'customer',
  isAuthenticated: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action: PayloadAction<{ user: AuthUser; token: string }>) {
      state.user = action.payload.user
      state.token = action.payload.token
      state.role = action.payload.user.role
      state.isAuthenticated = true
    },
    logout(state) {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      state.role = 'customer'
    },
    setRole(state, action: PayloadAction<UserRole>) {
      state.role = action.payload
      if (state.user) state.user.role = action.payload
    },
  },
})

export const { login, logout, setRole } = authSlice.actions
export default authSlice.reducer

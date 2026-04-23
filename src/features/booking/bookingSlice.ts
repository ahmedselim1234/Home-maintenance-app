import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface BookingAddress {
  governorate: string
  city: string
  street: string
  building: string
  floor: string
  apartment: string
}

export interface BookingFormData {
  serviceId: string
  description: string
  photoPreview: string | null
  selectedDate: string
  selectedTime: string
  address: BookingAddress
}

interface BookingState {
  step: 1 | 2 | 3 | 4
  workerId: string | null
  formData: BookingFormData
  confirmedBookingId: string | null
}

const initialFormData: BookingFormData = {
  serviceId: '',
  description: '',
  photoPreview: null,
  selectedDate: '',
  selectedTime: '',
  address: {
    governorate: '',
    city: '',
    street: '',
    building: '',
    floor: '',
    apartment: '',
  },
}

const initialState: BookingState = {
  step: 1,
  workerId: null,
  formData: initialFormData,
  confirmedBookingId: null,
}

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    initBooking(state, action: PayloadAction<string>) {
      state.workerId = action.payload
      state.step = 1
      state.formData = initialFormData
      state.confirmedBookingId = null
    },
    nextStep(state) {
      if (state.step < 4) state.step = (state.step + 1) as 1 | 2 | 3 | 4
    },
    prevStep(state) {
      if (state.step > 1) state.step = (state.step - 1) as 1 | 2 | 3 | 4
    },
    setField<K extends keyof BookingFormData>(
      state: BookingState,
      action: PayloadAction<{ key: K; value: BookingFormData[K] }>
    ) {
      state.formData[action.payload.key] = action.payload.value
    },
    setAddress(state, action: PayloadAction<Partial<BookingAddress>>) {
      state.formData.address = { ...state.formData.address, ...action.payload }
    },
    confirmBooking(state, action: PayloadAction<string>) {
      state.confirmedBookingId = action.payload
    },
    resetBooking(state) {
      Object.assign(state, initialState)
    },
  },
})

export const { initBooking, nextStep, prevStep, setField, setAddress, confirmBooking, resetBooking } =
  bookingSlice.actions
export default bookingSlice.reducer

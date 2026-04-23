import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
import { workers } from '../mock/workers'
import type { Worker } from '../mock/workers'
import { bookings } from '../mock/bookings'
import type { Booking, BookingStatus } from '../mock/bookings'
import { reviews } from '../mock/reviews'
import type { Review } from '../mock/reviews'
import { categories } from '../mock/categories'
import type { Category } from '../mock/categories'
import { weeklyEarnings, monthlyEarnings, payouts } from '../mock/earnings'
import type { EarningsDataPoint, PayoutRecord } from '../mock/earnings'

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export interface WorkerFilters {
  category?: string
  city?: string
  minRating?: number
  maxPrice?: number
  search?: string
  sortBy?: 'rating' | 'price_asc' | 'price_desc'
}

export interface PaginatedWorkers {
  data: Worker[]
  total: number
  page: number
  hasMore: boolean
}

export interface CreateBookingData {
  workerId: string
  serviceId: string
  description: string
  selectedDate: string
  selectedTime: string
  address: {
    governorate: string
    city: string
    street: string
    building: string
    floor: string
    apartment: string
  }
  notes?: string
}

export interface EarningsResponse {
  data: EarningsDataPoint[]
  payouts: PayoutRecord[]
  totalEarnings: number
  totalJobs: number
}

export const servicesApi = createApi({
  reducerPath: 'servicesApi',
  baseQuery: fakeBaseQuery(),
  tagTypes: ['Workers', 'Bookings', 'Reviews', 'Favorites'],
  endpoints: builder => ({
    getWorkers: builder.query<PaginatedWorkers, { page?: number; filters?: WorkerFilters }>({
      queryFn: async ({ page = 1, filters = {} }) => {
        await delay(500)
        const pageSize = 8
        let filtered = [...workers]

        if (filters.category) filtered = filtered.filter(w => w.categoryId === filters.category)
        if (filters.city) filtered = filtered.filter(w => w.city.includes(filters.city!))
        if (filters.minRating) filtered = filtered.filter(w => w.rating >= filters.minRating!)
        if (filters.maxPrice) filtered = filtered.filter(w => w.hourlyRate <= filters.maxPrice!)
        if (filters.search) {
          const q = filters.search.toLowerCase()
          filtered = filtered.filter(
            w => w.name.toLowerCase().includes(q) || w.specialty.toLowerCase().includes(q) || w.city.toLowerCase().includes(q)
          )
        }

        if (filters.sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating)
        else if (filters.sortBy === 'price_asc') filtered.sort((a, b) => a.hourlyRate - b.hourlyRate)
        else if (filters.sortBy === 'price_desc') filtered.sort((a, b) => b.hourlyRate - a.hourlyRate)

        const start = (page - 1) * pageSize
        const data = filtered.slice(start, start + pageSize)

        return { data: { data, total: filtered.length, page, hasMore: start + pageSize < filtered.length } }
      },
      providesTags: ['Workers'],
    }),

    getWorkerById: builder.query<Worker | null, string>({
      queryFn: async id => {
        await delay(500)
        const worker = workers.find(w => w.id === id) ?? null
        return { data: worker }
      },
      providesTags: (_r, _e, id) => [{ type: 'Workers', id }],
    }),

    getCategories: builder.query<Category[], void>({
      queryFn: async () => {
        await delay(300)
        return { data: categories }
      },
    }),

    getBookings: builder.query<Booking[], { status?: BookingStatus; userId?: string }>({
      queryFn: async ({ status, userId = 'current' }) => {
        await delay(500)
        let result = bookings.filter(b => b.userId === userId)
        if (status) result = result.filter(b => b.status === status)
        return { data: result }
      },
      providesTags: ['Bookings'],
    }),

    getWorkerBookings: builder.query<Booking[], { workerId: string; status?: BookingStatus }>({
      queryFn: async ({ workerId, status }) => {
        await delay(500)
        let result = bookings.filter(b => b.workerId === workerId && b.userId !== 'current')
        if (status) result = result.filter(b => b.status === status)
        return { data: result }
      },
      providesTags: ['Bookings'],
    }),

    createBooking: builder.mutation<Booking, CreateBookingData>({
      queryFn: async data => {
        await delay(800)
        const worker = workers.find(w => w.id === data.workerId)
        const service = worker?.services.find(s => s.name === data.serviceId) ?? worker?.services[0]
        const newBooking: Booking = {
          id: `b${Date.now()}`,
          workerId: data.workerId,
          workerName: worker?.name ?? '',
          workerPhoto: worker?.photo ?? '',
          userId: 'current',
          service: service?.name ?? data.serviceId,
          status: 'pending',
          date: data.selectedDate,
          time: data.selectedTime,
          address: `${data.address.street}، ${data.address.building}`,
          city: data.address.city,
          price: service?.price ?? 0,
          notes: data.description,
          createdAt: new Date().toISOString().split('T')[0],
        }
        bookings.push(newBooking)
        return { data: newBooking }
      },
      invalidatesTags: ['Bookings'],
    }),

    updateBookingStatus: builder.mutation<Booking, { id: string; status: BookingStatus }>({
      queryFn: async ({ id, status }) => {
        await delay(400)
        const idx = bookings.findIndex(b => b.id === id)
        if (idx === -1) return { error: { error: 'Booking not found', status: 'CUSTOM_ERROR' } }
        // Replace the entry rather than mutating — RTK Query's Immer cache freezes objects
        const updated = { ...bookings[idx], status }
        bookings[idx] = updated
        return { data: updated }
      },
      onQueryStarted: async ({ id, status }, { dispatch, queryFulfilled, getState }) => {
        const patches: Array<{ undo: () => void }> = []
        const state = getState() as { servicesApi: ReturnType<typeof servicesApi.reducer> }
        void state
        const patchResult = dispatch(
          servicesApi.util.updateQueryData('getBookings', { userId: 'current' }, draft => {
            const b = draft.find(b => b.id === id)
            if (b) b.status = status
          })
        )
        patches.push(patchResult)
        try {
          await queryFulfilled
        } catch {
          patches.forEach(p => p.undo())
        }
      },
      invalidatesTags: ['Bookings'],
    }),

    getWorkerEarnings: builder.query<EarningsResponse, { workerId: string; period: 'weekly' | 'monthly' }>({
      queryFn: async ({ period }) => {
        await delay(500)
        const data = period === 'weekly' ? weeklyEarnings : monthlyEarnings
        const totalEarnings = data.reduce((sum, d) => sum + d.amount, 0)
        const totalJobs = data.reduce((sum, d) => sum + d.jobs, 0)
        return { data: { data, payouts, totalEarnings, totalJobs } }
      },
    }),

    getReviews: builder.query<{ data: Review[]; total: number }, { workerId: string; page?: number; rating?: number }>({
      queryFn: async ({ workerId, page = 1, rating }) => {
        await delay(400)
        const pageSize = 5
        let filtered = reviews.filter(r => r.workerId === workerId)
        if (rating) filtered = filtered.filter(r => Math.floor(r.rating) === rating)
        const total = filtered.length
        const data = filtered.slice((page - 1) * pageSize, page * pageSize)
        return { data: { data, total } }
      },
      providesTags: (_r, _e, { workerId }) => [{ type: 'Reviews', id: workerId }],
    }),
  }),
})

export const {
  useGetWorkersQuery,
  useGetWorkerByIdQuery,
  useGetCategoriesQuery,
  useGetBookingsQuery,
  useGetWorkerBookingsQuery,
  useCreateBookingMutation,
  useUpdateBookingStatusMutation,
  useGetWorkerEarningsQuery,
  useGetReviewsQuery,
} = servicesApi

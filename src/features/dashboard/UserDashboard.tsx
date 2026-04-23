import { useState, useActionState, startTransition } from 'react'
import { useFormStatus } from 'react-dom'
import { useSelector, useDispatch } from 'react-redux'
import { useOptimistic } from 'react'
import { motion } from 'framer-motion'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Calendar, Heart, LayoutDashboard, CheckCircle,
  Clock, DollarSign, Trash2, Eye, X
} from 'lucide-react'
import { useGetBookingsQuery, useUpdateBookingStatusMutation } from '../../services/api'
import type { RootState } from '../../app/store'
import { removeFavorite } from '../favorites/favoritesSlice'
import { addToast } from '../ui/uiSlice'
import { toggleSidebar } from '../ui/uiSlice'
import { logout } from '../auth/authSlice'
import { workers } from '../../mock/workers'
import { Sidebar } from '../../components/layout/Sidebar'
import { StatusBadge } from '../../components/common/Badge'
import { StarRating } from '../../components/common/StarRating'
import { Button } from '../../components/common/Button'
import { Skeleton } from '../../components/common/Skeleton'
import { formatArabicDate, formatShortDate } from '../../utils/formatDate'
import { formatPrice } from '../../utils/formatPrice'
import type { BookingStatus } from '../../mock/bookings'
import { cn } from '../../utils/cn'
import { useNavigate } from 'react-router-dom'

function SaveButton() {
  const { pending } = useFormStatus()
  return <Button type="submit" loading={pending} className="mt-4">{pending ? 'جاري الحفظ...' : 'حفظ التغييرات'}</Button>
}

export function UserDashboard() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const activeTab = searchParams.get('tab') ?? ''
  const { user } = useSelector((state: RootState) => state.auth)
  const favoriteIds = useSelector((state: RootState) => state.favorites.favoriteIds)
  const [statusFilter, setStatusFilter] = useState<BookingStatus | undefined>()

  const { data: bookings, isLoading } = useGetBookingsQuery({ userId: 'current' })
  const [updateStatus] = useUpdateBookingStatusMutation()

  const favoriteWorkers = workers.filter(w => favoriteIds.includes(w.id))

  // useOptimistic for favorites
  const [optimisticFavs, removeFavOptimistic] = useOptimistic(
    favoriteWorkers,
    (prev, removedId: string) => prev.filter(w => w.id !== removedId)
  )

  const handleRemoveFavorite = (id: string) => {
    startTransition(() => removeFavOptimistic(id))
    dispatch(removeFavorite(id))
    dispatch(addToast({ type: 'info', message: 'تمت إزالة الفني من المفضلة' }))
  }

  const handleCancelBooking = async (id: string) => {
    await updateStatus({ id, status: 'cancelled' })
    dispatch(addToast({ type: 'success', message: 'تم إلغاء الحجز' }))
  }

  const saveProfileAction = async (_prev: null, _formData: FormData) => {
    await new Promise(r => setTimeout(r, 600))
    dispatch(addToast({ type: 'success', message: 'تم حفظ التغييرات بنجاح' }))
    return null
  }
  const [, profileFormAction] = useActionState(saveProfileAction, null)

  const filteredBookings = statusFilter ? bookings?.filter(b => b.status === statusFilter) : bookings
  const upcoming = bookings?.filter(b => b.status === 'confirmed' || b.status === 'pending').length ?? 0
  const completed = bookings?.filter(b => b.status === 'completed').length ?? 0
  const totalSpent = bookings?.filter(b => b.status === 'completed').reduce((s, b) => s + b.price, 0) ?? 0

  return (
    <div className="min-h-screen bg-bg flex">
      <Sidebar />

      <main className="flex-1 min-w-0 p-4 sm:p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-heading font-bold text-2xl text-dark">
              {activeTab === '' ? 'نظرة عامة' : activeTab === 'bookings' ? 'حجوزاتي' : activeTab === 'favorites' ? 'المفضلة' : 'الإعدادات'}
            </h1>
            <p className="text-gray-500 text-sm">مرحبًا، {user?.name}</p>
          </div>
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="lg:hidden p-2 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
          >
            <LayoutDashboard className="w-5 h-5" />
          </button>
        </div>

        {/* Overview tab */}
        {activeTab === '' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'إجمالي الحجوزات', value: bookings?.length ?? 0, icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'القادمة', value: upcoming, icon: Clock, color: 'text-primary', bg: 'bg-primary/10' },
                { label: 'المكتملة', value: completed, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'إجمالي الإنفاق', value: formatPrice(totalSpent), icon: DollarSign, color: 'text-accent-dark', bg: 'bg-accent/10' },
              ].map(stat => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl border border-gray-100 p-5"
                  >
                    <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                      <Icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <p className="font-heading font-bold text-2xl text-dark">{stat.value}</p>
                    <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                  </motion.div>
                )
              })}
            </div>

            {/* Recent bookings */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h2 className="font-heading font-semibold text-lg text-dark mb-4">آخر الحجوزات</h2>
              {isLoading ? (
                <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-14" />)}</div>
              ) : (
                <div className="space-y-3">
                  {bookings?.slice(0, 4).map(b => (
                    <div key={b.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                      <img src={b.workerPhoto} alt={b.workerName} className="w-9 h-9 rounded-full object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-dark truncate">{b.service}</p>
                        <p className="text-xs text-gray-400">{formatShortDate(b.date)} — {b.workerName}</p>
                      </div>
                      <StatusBadge status={b.status} />
                    </div>
                  ))}
                </div>
              )}
              <Link to="/dashboard?tab=bookings" className="text-sm text-primary hover:underline mt-3 block">عرض كل الحجوزات →</Link>
            </div>
          </div>
        )}

        {/* Bookings tab */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {[undefined, 'pending', 'confirmed', 'in_progress', 'completed', 'cancelled'].map(s => (
                <button
                  key={String(s)}
                  onClick={() => setStatusFilter(s as BookingStatus | undefined)}
                  className={cn(
                    'px-3 py-1.5 rounded-xl text-sm font-medium border transition-colors',
                    statusFilter === s ? 'bg-primary text-white border-primary' : 'border-gray-200 text-gray-600 hover:border-primary'
                  )}
                >
                  {s === undefined ? 'الكل' : s === 'pending' ? 'انتظار' : s === 'confirmed' ? 'مؤكد' : s === 'in_progress' ? 'جاري' : s === 'completed' ? 'مكتمل' : 'ملغى'}
                </button>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              {isLoading ? (
                <div className="p-5 space-y-3">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-16" />)}</div>
              ) : filteredBookings?.length === 0 ? (
                <div className="p-12 text-center text-gray-400">
                  <Calendar className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>لا يوجد حجوزات</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {filteredBookings?.map(b => (
                    <div key={b.id} className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors">
                      <img src={b.workerPhoto} alt={b.workerName} className="w-11 h-11 rounded-full object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-dark">{b.service}</p>
                        <p className="text-xs text-gray-500">{b.workerName} · {formatArabicDate(b.date)} · {b.time}</p>
                        <p className="text-xs text-gray-400">{b.address}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <StatusBadge status={b.status} />
                        <p className="font-bold text-primary text-sm">{formatPrice(b.price)}</p>
                        {(b.status === 'pending' || b.status === 'confirmed') && (
                          <button
                            onClick={() => handleCancelBooking(b.id)}
                            className="text-xs text-danger hover:underline flex items-center gap-1"
                          >
                            <X className="w-3 h-3" /> إلغاء
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Favorites tab */}
        {activeTab === 'favorites' && (
          <div>
            {optimisticFavs.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-gray-400">
                <Heart className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>لا يوجد فنيون في المفضلة</p>
                <Link to="/services" className="text-primary text-sm hover:underline mt-2 block">تصفح الفنيين</Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {optimisticFavs.map(w => (
                  <div key={w.id} className="bg-white rounded-2xl border border-gray-100 p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <img src={w.photo} alt={w.name} className="w-12 h-12 rounded-full object-cover" />
                      <div className="flex-1">
                        <p className="font-semibold text-sm text-dark">{w.name}</p>
                        <p className="text-xs text-gray-400">{w.specialty} · {w.city}</p>
                        <StarRating rating={w.rating} size="sm" />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link to={`/workers/${w.id}`} className="flex-1">
                        <Button variant="secondary" size="sm" className="w-full">
                          <Eye className="w-3.5 h-3.5" /> عرض
                        </Button>
                      </Link>
                      <button
                        onClick={() => handleRemoveFavorite(w.id)}
                        className="p-2 rounded-lg border border-red-200 text-danger hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Profile tab */}
        {activeTab === 'profile' && (
          <div className="max-w-lg">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="font-heading font-semibold text-lg text-dark mb-5">تعديل المعلومات الشخصية</h2>
              <form action={profileFormAction} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">الاسم الكامل</label>
                  <input name="name" defaultValue={user?.name} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">البريد الإلكتروني</label>
                  <input name="email" type="email" defaultValue={user?.email} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" dir="ltr" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">تلقي إشعارات الحجز</label>
                  <div className="flex items-center gap-3">
                    <input type="checkbox" id="notif" defaultChecked className="w-4 h-4 accent-primary" />
                    <label htmlFor="notif" className="text-sm text-gray-600">إشعارات عبر البريد الإلكتروني</label>
                  </div>
                </div>
                <SaveButton />
              </form>

              <hr className="my-6 border-gray-100" />
              <button
                onClick={() => { dispatch(logout()); navigate('/') }}
                className="text-sm text-danger hover:underline flex items-center gap-1"
              >
                تسجيل الخروج من جميع الأجهزة
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

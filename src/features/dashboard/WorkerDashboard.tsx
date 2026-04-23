import { useState, useEffect, startTransition } from 'react'
import { useOptimistic } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import {
  LayoutDashboard, CheckCircle, X, DollarSign,
  ClipboardList, ChevronRight, ChevronLeft, Clock
} from 'lucide-react'
import { useGetWorkerBookingsQuery, useUpdateBookingStatusMutation, useGetWorkerEarningsQuery, useGetReviewsQuery } from '../../services/api'
import type { RootState } from '../../app/store'
import { addToast, toggleSidebar } from '../ui/uiSlice'
import { Sidebar } from '../../components/layout/Sidebar'
import { StatusBadge } from '../../components/common/Badge'
import { StarRating } from '../../components/common/StarRating'
import { Button } from '../../components/common/Button'
import { Skeleton } from '../../components/common/Skeleton'
import { CalendarPicker } from '../../components/booking/CalendarPicker'
import { formatArabicDate, formatRelativeDate } from '../../utils/formatDate'
import { formatPrice } from '../../utils/formatPrice'
import { workers } from '../../mock/workers'
import type { Booking, BookingStatus } from '../../mock/bookings'
import { cn } from '../../utils/cn'

function Countdown({ targetTime }: { targetTime: number }) {
  const [remaining, setRemaining] = useState(targetTime)
  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining(r => {
        if (r <= 1) { clearInterval(interval); return 0 }
        return r - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])
  const mins = Math.floor(remaining / 60)
  const secs = remaining % 60
  return (
    <span className={cn('font-mono text-sm font-bold', remaining < 60 ? 'text-danger' : 'text-primary')}>
      {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
    </span>
  )
}

export function WorkerDashboard() {
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()
  const activeTab = searchParams.get('tab') ?? ''
  const { user } = useSelector((state: RootState) => state.auth)
  const [period, setPeriod] = useState<'weekly' | 'monthly'>('weekly')
  const [reviewPage, setReviewPage] = useState(1)

  const workerId = 'w1'
  const workerData = workers.find(w => w.id === workerId)!

  const { data: incomingBookings, isLoading } = useGetWorkerBookingsQuery({ workerId, status: 'pending' })
  const { data: confirmedBookings } = useGetWorkerBookingsQuery({ workerId, status: 'confirmed' })
  const { data: earnings } = useGetWorkerEarningsQuery({ workerId, period })
  const { data: reviewsData } = useGetReviewsQuery({ workerId, page: reviewPage })
  const [updateStatus] = useUpdateBookingStatusMutation()

  const [optimisticBookings, updateOptimistic] = useOptimistic(
    incomingBookings ?? [],
    (prev: Booking[], { id, status }: { id: string; status: BookingStatus }) =>
      prev.map(b => b.id === id ? { ...b, status } : b)
  )

  const handleAccept = async (id: string) => {
    startTransition(() => updateOptimistic({ id, status: 'confirmed' }))
    await updateStatus({ id, status: 'confirmed' })
    dispatch(addToast({ type: 'success', message: 'تم قبول الطلب!' }))
  }

  const handleReject = async (id: string) => {
    startTransition(() => updateOptimistic({ id, status: 'cancelled' }))
    await updateStatus({ id, status: 'cancelled' })
    dispatch(addToast({ type: 'info', message: 'تم رفض الطلب' }))
  }

  return (
    <div className="min-h-screen bg-bg flex">
      <Sidebar />

      <main className="flex-1 min-w-0 p-4 sm:p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-heading font-bold text-2xl text-dark">
              {activeTab === '' ? 'الطلبات الواردة' : activeTab === 'schedule' ? 'جدولي' : activeTab === 'earnings' ? 'الأرباح' : activeTab === 'reviews' ? 'التقييمات' : 'ملفي الشخصي'}
            </h1>
            <p className="text-gray-500 text-sm">مرحبًا، {user?.name ?? workerData.name}</p>
          </div>
          <button onClick={() => dispatch(toggleSidebar())} className="lg:hidden p-2 rounded-lg border border-gray-200">
            <LayoutDashboard className="w-5 h-5" />
          </button>
        </div>

        {/* Incoming requests */}
        {activeTab === '' && (
          <div className="space-y-4">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-2xl" />)
            ) : optimisticBookings.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-gray-400">
                <ClipboardList className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>لا يوجد طلبات واردة</p>
              </div>
            ) : (
              optimisticBookings.filter(b => b.status === 'pending').map((b, i) => (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-2xl border border-gray-100 p-5"
                >
                  <div className="flex items-start justify-between flex-wrap gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-dark">{b.service}</p>
                        <StatusBadge status={b.status} />
                      </div>
                      <p className="text-sm text-gray-500">{formatArabicDate(b.date)} — {b.time}</p>
                      <p className="text-sm text-gray-400">{b.address}</p>
                      <p className="font-bold text-primary mt-1">{formatPrice(b.price)}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Clock className="w-3.5 h-3.5" />
                        <span>يتبقى: </span>
                        <Countdown targetTime={300 + i * 120} />
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="danger" onClick={() => handleReject(b.id)}>
                          <X className="w-4 h-4" /> رفض
                        </Button>
                        <Button size="sm" onClick={() => handleAccept(b.id)}>
                          <CheckCircle className="w-4 h-4" /> قبول
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}

        {/* Schedule tab */}
        {activeTab === 'schedule' && (
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="font-heading font-semibold text-lg text-dark mb-4">الحجوزات المؤكدة</h2>
            <CalendarPicker
              availability={workerData.availability}
              selectedDate=""
              selectedTime=""
              onSelect={() => {}}
            />
            <div className="mt-5 space-y-3">
              {confirmedBookings?.map(b => (
                <div key={b.id} className="flex items-center gap-3 p-3 bg-primary/5 rounded-xl">
                  <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-dark">{b.service}</p>
                    <p className="text-xs text-gray-500">{formatArabicDate(b.date)} — {b.time}</p>
                  </div>
                  <StatusBadge status={b.status} />
                </div>
              )) ?? <p className="text-gray-400 text-sm">لا يوجد حجوزات مؤكدة</p>}
            </div>
          </div>
        )}

        {/* Earnings tab */}
        {activeTab === 'earnings' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <DollarSign className="w-8 h-8 text-primary mb-2" />
                <p className="font-heading font-bold text-2xl text-dark">{formatPrice(earnings?.totalEarnings ?? 0)}</p>
                <p className="text-sm text-gray-500">إجمالي الأرباح</p>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <CheckCircle className="w-8 h-8 text-green-500 mb-2" />
                <p className="font-heading font-bold text-2xl text-dark">{earnings?.totalJobs ?? 0}</p>
                <p className="text-sm text-gray-500">مهمة مكتملة</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading font-semibold text-lg text-dark">الأرباح</h2>
                <div className="flex gap-2">
                  {(['weekly', 'monthly'] as const).map(p => (
                    <button
                      key={p}
                      onClick={() => setPeriod(p)}
                      className={cn('px-3 py-1 rounded-lg text-sm font-medium transition-colors', period === p ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600')}
                    >
                      {p === 'weekly' ? 'أسبوعي' : 'شهري'}
                    </button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={earnings?.data ?? []} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#9ca3af' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} />
                  <Tooltip formatter={(v) => [`${v} ج.م`, 'الأرباح']} />
                  <Bar dataKey="amount" fill="#0D7377" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h2 className="font-heading font-semibold text-lg text-dark mb-4">سجل المدفوعات</h2>
              <div className="divide-y divide-gray-50">
                {earnings?.payouts.map(p => (
                  <div key={p.id} className="py-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-dark">{p.method}</p>
                      <p className="text-xs text-gray-400">{formatArabicDate(p.date)}</p>
                    </div>
                    <div className="text-end">
                      <p className="font-bold text-primary">{formatPrice(p.amount)}</p>
                      <span className={cn('text-xs px-2 py-0.5 rounded-full', p.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700')}>
                        {p.status === 'completed' ? 'مكتمل' : 'معلق'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Reviews tab */}
        {activeTab === 'reviews' && (
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="font-heading font-semibold text-lg text-dark mb-4">تقييماتي</h2>
            <div className="space-y-4">
              {reviewsData?.data.map(r => (
                <div key={r.id} className="pb-4 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-3 mb-2">
                    <img src={r.userAvatar} alt={r.userName} className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <p className="font-semibold text-sm text-dark">{r.userName}</p>
                      <p className="text-xs text-gray-400">{formatRelativeDate(r.date)}</p>
                    </div>
                    <StarRating rating={r.rating} size="sm" />
                  </div>
                  <p className="text-gray-600 text-sm">{r.comment}</p>
                </div>
              ))}
            </div>
            {reviewsData && reviewsData.total > 5 && (
              <div className="flex justify-center gap-3 mt-4">
                <button onClick={() => setReviewPage(p => Math.max(1, p - 1))} disabled={reviewPage === 1} className="p-2 rounded-lg border border-gray-200 disabled:opacity-40">
                  <ChevronRight className="w-4 h-4" />
                </button>
                <span className="text-sm text-gray-500">{reviewPage}</span>
                <button onClick={() => setReviewPage(p => p + 1)} disabled={reviewPage >= Math.ceil(reviewsData.total / 5)} className="p-2 rounded-lg border border-gray-200 disabled:opacity-40">
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Profile tab */}
        {activeTab === 'profile' && (
          <div className="max-w-lg">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex items-center gap-4 mb-6">
                <img src={workerData.photo} alt={workerData.name} className="w-16 h-16 rounded-full object-cover" />
                <div>
                  <h2 className="font-heading font-bold text-xl text-dark">{workerData.name}</h2>
                  <p className="text-gray-500">{workerData.specialty}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <StarRating rating={workerData.rating} size="sm" />
                    <span className="text-xs text-gray-400">({workerData.reviewsCount})</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">نبذة تعريفية</label>
                  <textarea defaultValue={workerData.bio} rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary resize-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">سعر الساعة (ج.م)</label>
                  <input type="number" defaultValue={workerData.hourlyRate} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary" />
                </div>
                <Button className="w-full">حفظ التغييرات</Button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

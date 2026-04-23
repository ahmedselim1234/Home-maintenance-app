import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useDispatch } from 'react-redux'
import { Users, Calendar, DollarSign, MapPin, CheckCircle, X, LayoutDashboard } from 'lucide-react'
import { workers } from '../mock/workers'
import { bookings } from '../mock/bookings'
import { monthlyEarnings } from '../mock/earnings'
import { Sidebar } from '../components/layout/Sidebar'
import { StatusBadge } from '../components/common/Badge'
import { Button } from '../components/common/Button'
import { addToast, toggleSidebar } from '../features/ui/uiSlice'
import { formatArabicDate } from '../utils/formatDate'
import { formatPrice } from '../utils/formatPrice'

export function AdminPage() {
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()
  const activeTab = searchParams.get('tab') ?? ''
  const [pendingWorkers, setPendingWorkers] = useState(workers.filter(w => !w.isVerified))

  const totalRevenue = bookings.filter(b => b.status === 'completed').reduce((s, b) => s + b.price, 0)

  const approveWorker = (id: string) => {
    setPendingWorkers(prev => prev.filter(w => w.id !== id))
    dispatch(addToast({ type: 'success', message: 'تم قبول تسجيل الفني' }))
  }

  const rejectWorker = (id: string) => {
    setPendingWorkers(prev => prev.filter(w => w.id !== id))
    dispatch(addToast({ type: 'info', message: 'تم رفض تسجيل الفني' }))
  }

  return (
    <div className="min-h-screen bg-bg flex">
      <Sidebar />

      <main className="flex-1 min-w-0 p-4 sm:p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-heading font-bold text-2xl text-dark">لوحة الإدارة</h1>
          <button onClick={() => dispatch(toggleSidebar())} className="lg:hidden p-2 rounded-lg border border-gray-200">
            <LayoutDashboard className="w-5 h-5" />
          </button>
        </div>

        {/* Stats */}
        {activeTab === '' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'إجمالي الفنيين', value: workers.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'إجمالي الحجوزات', value: bookings.length, icon: Calendar, color: 'text-primary', bg: 'bg-primary/10' },
                { label: 'الإيرادات', value: formatPrice(totalRevenue), icon: DollarSign, color: 'text-accent-dark', bg: 'bg-accent/10' },
                { label: 'المدن المخدومة', value: 26, icon: MapPin, color: 'text-green-600', bg: 'bg-green-50' },
              ].map(stat => {
                const Icon = stat.icon
                return (
                  <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-5">
                    <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                      <Icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <p className="font-heading font-bold text-2xl text-dark">{stat.value}</p>
                    <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                  </div>
                )
              })}
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h2 className="font-heading font-semibold text-lg text-dark mb-4">الإيرادات الشهرية</h2>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={monthlyEarnings}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#9ca3af' }} />
                  <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} />
                  <Tooltip formatter={(v) => [`${v} ج.م`, 'الإيرادات']} />
                  <Line type="monotone" dataKey="amount" stroke="#0D7377" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Workers approval */}
        {activeTab === 'workers' && (
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h2 className="font-heading font-semibold text-lg text-dark">طلبات تسجيل الفنيين</h2>
              <p className="text-sm text-gray-500">{pendingWorkers.length} طلب في انتظار المراجعة</p>
            </div>
            {pendingWorkers.length === 0 ? (
              <div className="p-12 text-center text-gray-400">
                <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-400 opacity-50" />
                <p>لا يوجد طلبات معلقة</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {pendingWorkers.map(w => (
                  <div key={w.id} className="p-4 flex items-center gap-4">
                    <img src={w.photo} alt={w.name} className="w-11 h-11 rounded-full object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-dark">{w.name}</p>
                      <p className="text-xs text-gray-500">{w.specialty} · {w.city} · {w.yearsExp} سنة خبرة</p>
                      <p className="text-xs text-gray-400">{w.phone}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Button size="sm" variant="danger" onClick={() => rejectWorker(w.id)}>
                        <X className="w-4 h-4" /> رفض
                      </Button>
                      <Button size="sm" onClick={() => approveWorker(w.id)}>
                        <CheckCircle className="w-4 h-4" /> قبول
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Bookings overview */}
        {activeTab === 'bookings' && (
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h2 className="font-heading font-semibold text-lg text-dark">جميع الحجوزات</h2>
            </div>
            <div className="divide-y divide-gray-50">
              {bookings.map(b => (
                <div key={b.id} className="p-4 flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-dark">{b.service}</p>
                    <p className="text-xs text-gray-500">{b.workerName} · {formatArabicDate(b.date)}</p>
                    <p className="text-xs text-gray-400">{b.city}</p>
                  </div>
                  <div className="text-end shrink-0">
                    <StatusBadge status={b.status} />
                    <p className="font-bold text-primary text-sm mt-1">{formatPrice(b.price)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

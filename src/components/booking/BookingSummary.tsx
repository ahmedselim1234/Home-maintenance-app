import { CheckCircle, User, Calendar, MapPin, Wrench, Clock } from 'lucide-react'
import { formatArabicDate } from '../../utils/formatDate'
import { formatPrice } from '../../utils/formatPrice'
import type { Worker } from '../../mock/workers'

interface BookingSummaryProps {
  worker: Worker
  service: string
  servicePrice: number
  date: string
  time: string
  address: string
  bookingId?: string
  isConfirmation?: boolean
}

export function BookingSummary({
  worker, service, servicePrice, date, time, address, bookingId, isConfirmation
}: BookingSummaryProps) {
  if (isConfirmation) {
    return (
      <div className="text-center py-8">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h2 className="font-heading font-bold text-2xl text-dark mb-2">تم تأكيد الحجز!</h2>
        <p className="text-gray-500 mb-6">سيتواصل معك الفني قبل الموعد بساعة لتأكيد الحضور</p>
        <div className="bg-gray-50 rounded-2xl p-4 text-start max-w-sm mx-auto">
          <p className="text-xs text-gray-400 mb-1">رقم الحجز</p>
          <p className="font-mono font-bold text-primary text-lg mb-4">#{bookingId}</p>
          <div className="space-y-3">
            <SummaryRow icon={User} label="الفني" value={worker.name} />
            <SummaryRow icon={Wrench} label="الخدمة" value={service} />
            <SummaryRow icon={Calendar} label="التاريخ" value={formatArabicDate(date)} />
            <SummaryRow icon={Clock} label="الوقت" value={time} />
            <SummaryRow icon={MapPin} label="العنوان" value={address} />
            <div className="border-t border-gray-200 pt-3 flex justify-between">
              <span className="font-semibold text-gray-700">إجمالي التكلفة</span>
              <span className="font-bold text-primary text-lg">{formatPrice(servicePrice)}</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 rounded-2xl p-5 space-y-3">
      <h3 className="font-heading font-bold text-lg text-dark mb-4">ملخص الحجز</h3>
      <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
        <img src={worker.photo} alt={worker.name} className="w-12 h-12 rounded-full object-cover" />
        <div>
          <p className="font-semibold text-dark">{worker.name}</p>
          <p className="text-sm text-gray-500">{worker.specialty}</p>
        </div>
      </div>
      <SummaryRow icon={Wrench} label="الخدمة" value={service} />
      <SummaryRow icon={Calendar} label="التاريخ" value={formatArabicDate(date)} />
      <SummaryRow icon={Clock} label="الوقت" value={time} />
      <SummaryRow icon={MapPin} label="العنوان" value={address} />
      <div className="border-t border-gray-200 pt-3 flex justify-between">
        <span className="font-semibold text-gray-700">التكلفة المتوقعة</span>
        <span className="font-bold text-primary text-lg">{formatPrice(servicePrice)}</span>
      </div>
    </div>
  )
}

function SummaryRow({ icon: Icon, label, value }: { icon: React.ComponentType<{className?: string}>; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <Icon className="w-4 h-4 text-primary mt-0.5 shrink-0" />
      <div>
        <p className="text-xs text-gray-400">{label}</p>
        <p className="text-sm font-medium text-gray-700">{value}</p>
      </div>
    </div>
  )
}

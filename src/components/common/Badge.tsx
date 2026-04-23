import { cn } from '../../utils/cn'
import type { BookingStatus } from '../../mock/bookings'

const statusConfig: Record<BookingStatus, { label: string; className: string }> = {
  pending: { label: 'قيد الانتظار', className: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  confirmed: { label: 'مؤكد', className: 'bg-teal-100 text-teal-800 border-teal-200' },
  in_progress: { label: 'جاري التنفيذ', className: 'bg-blue-100 text-blue-800 border-blue-200' },
  completed: { label: 'مكتمل', className: 'bg-green-100 text-green-800 border-green-200' },
  cancelled: { label: 'ملغى', className: 'bg-red-100 text-red-800 border-red-200' },
}

interface StatusBadgeProps {
  status: BookingStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status]
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border', config.className, className)}>
      {config.label}
    </span>
  )
}

interface BadgeProps {
  children: React.ReactNode
  color?: 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'gray'
  className?: string
}

const colorMap = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/10 text-accent-dark',
  success: 'bg-green-100 text-green-800',
  warning: 'bg-yellow-100 text-yellow-800',
  danger: 'bg-red-100 text-red-800',
  gray: 'bg-gray-100 text-gray-700',
}

export function Badge({ children, color = 'primary', className }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold', colorMap[color], className)}>
      {children}
    </span>
  )
}

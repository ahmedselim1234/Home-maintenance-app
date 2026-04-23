import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import {
  LayoutDashboard, Calendar, Heart, User, Star, DollarSign,
  ClipboardList, Settings, X, ChevronLeft
} from 'lucide-react'
import type { RootState } from '../../app/store'
import { toggleSidebar } from '../../features/ui/uiSlice'
import { cn } from '../../utils/cn'

interface NavItem {
  label: string
  to: string
  icon: React.ComponentType<{ className?: string }>
  tab?: string
}

const customerNav: NavItem[] = [
  { label: 'نظرة عامة', to: '/dashboard', icon: LayoutDashboard },
  { label: 'حجوزاتي', to: '/dashboard?tab=bookings', icon: Calendar },
  { label: 'المفضلة', to: '/dashboard?tab=favorites', icon: Heart },
  { label: 'الإعدادات', to: '/dashboard?tab=profile', icon: Settings },
]

const workerNav: NavItem[] = [
  { label: 'الطلبات الواردة', to: '/worker-dashboard', icon: ClipboardList },
  { label: 'جدولي', to: '/worker-dashboard?tab=schedule', icon: Calendar },
  { label: 'الأرباح', to: '/worker-dashboard?tab=earnings', icon: DollarSign },
  { label: 'التقييمات', to: '/worker-dashboard?tab=reviews', icon: Star },
  { label: 'ملفي الشخصي', to: '/worker-dashboard?tab=profile', icon: User },
]

const adminNav: NavItem[] = [
  { label: 'الإحصائيات', to: '/admin', icon: LayoutDashboard },
  { label: 'الفنيون', to: '/admin?tab=workers', icon: User },
  { label: 'الحجوزات', to: '/admin?tab=bookings', icon: Calendar },
]

export function Sidebar() {
  const dispatch = useDispatch()
  const location = useLocation()
  const { role } = useSelector((state: RootState) => state.auth)
  const { sidebarOpen } = useSelector((state: RootState) => state.ui)

  const navItems = role === 'worker' ? workerNav : role === 'admin' ? adminNav : customerNav

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
        <span className="font-heading font-bold text-primary text-lg">
          {role === 'worker' ? 'لوحة الفني' : role === 'admin' ? 'لوحة الإدارة' : 'حسابي'}
        </span>
        <button onClick={() => dispatch(toggleSidebar())} className="p-1 rounded-lg hover:bg-gray-100 transition-colors lg:hidden">
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(item => {
          const Icon = item.icon
          const isActive = location.pathname + location.search === item.to ||
            (item.to === '/dashboard' && location.pathname === '/dashboard' && !location.search) ||
            (item.to === '/worker-dashboard' && location.pathname === '/worker-dashboard' && !location.search) ||
            (item.to === '/admin' && location.pathname === '/admin' && !location.search)

          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-primary'
              )}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <AnimatePresence>
                {sidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="overflow-hidden whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          )
        })}
      </nav>

      <div className="px-3 py-4 border-t border-gray-100">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="hidden lg:flex items-center gap-2 px-3 py-2 text-sm text-gray-500 hover:text-primary hover:bg-gray-100 rounded-xl transition-colors w-full"
        >
          <ChevronLeft className={cn('w-4 h-4 transition-transform', !sidebarOpen && 'rotate-180')} />
          {sidebarOpen && <span>طي القائمة</span>}
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 220 : 64 }}
        transition={{ duration: 0.2 }}
        className="hidden lg:flex flex-col bg-white border-l border-gray-100 h-full overflow-hidden shrink-0"
      >
        {sidebarContent}
      </motion.aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => dispatch(toggleSidebar())}
              className="lg:hidden fixed inset-0 bg-black/40 z-40"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="lg:hidden fixed start-0 top-0 bottom-0 w-64 bg-white z-50 shadow-xl"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

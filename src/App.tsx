import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import type { RootState } from './app/store'
import { Navbar } from './components/layout/Navbar'
import { ToastContainer } from './components/common/Toast'
import { HomePage } from './pages/HomePage'
import { ServicesPage } from './pages/ServicesPage'
import { WorkerProfile } from './features/workers/WorkerProfile'
import { BookingWizard } from './features/booking/BookingWizard'
import { LoginPage } from './features/auth/LoginPage'
import { RegisterPage } from './features/auth/RegisterPage'
import { UserDashboard } from './features/dashboard/UserDashboard'
import { WorkerDashboard } from './features/dashboard/WorkerDashboard'
import { AdminPage } from './pages/AdminPage'
import { NotFoundPage } from './pages/NotFoundPage'
import type { UserRole } from './features/auth/authSlice'


const NO_NAVBAR_ROUTES = ['/login', '/register']

function ProtectedRoute({
  children,
  requiredRole,
}: {
  children: React.ReactNode
  requiredRole?: UserRole | UserRole[]
}) {
  const { isAuthenticated, role } = useSelector((state: RootState) => state.auth)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (requiredRole) {
    const allowed = Array.isArray(requiredRole) ? requiredRole : [requiredRole]
    if (!allowed.includes(role)) {
      return <Navigate to="/" replace />
    }
  }

  return <>{children}</>
}

export default function App() {
  const location = useLocation()
  const showNavbar = !NO_NAVBAR_ROUTES.includes(location.pathname)

  return (
    <div className="min-h-screen bg-bg">
      {showNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/workers/:id" element={<WorkerProfile />} />
        <Route path="/book/:workerId" element={<BookingWizard />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute requiredRole="customer">
              <UserDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/worker-dashboard"
          element={
            <ProtectedRoute requiredRole="worker">
              <WorkerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <ToastContainer />
    </div>
  )
}

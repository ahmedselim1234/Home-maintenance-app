import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { Eye, EyeOff, LogIn } from 'lucide-react'
import { useState } from 'react'
import { login } from './authSlice'
import { addToast } from '../ui/uiSlice'
import { workers } from '../../mock/workers'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full py-3 px-6 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
    >
      {pending ? (
        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ) : (
        <LogIn className="w-5 h-5" />
      )}
      {pending ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
    </button>
  )
}

const DEMO_ACCOUNTS = [
  { email: 'customer@test.com', label: 'عميل', role: 'customer' as const },
  { email: 'worker@test.com', label: 'فني', role: 'worker' as const },
  { email: 'admin@test.com', label: 'مدير', role: 'admin' as const },
]

export function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [showPass, setShowPass] = useState(false)
  const [demoEmail, setDemoEmail] = useState('')

  const loginAction = async (_prev: string | null, formData: FormData) => {
    await new Promise(r => setTimeout(r, 800))
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    if (!email || !password) return 'يرجى ملء جميع الحقول'

    // Mock auth logic
    let role: 'customer' | 'worker' | 'admin' = 'customer'
    if (email === 'worker@test.com') role = 'worker'
    if (email === 'admin@test.com') role = 'admin'

    const workerData = role === 'worker' ? workers[0] : null

    dispatch(login({
      user: {
        id: `u_${role}`,
        name: workerData?.name ?? (role === 'admin' ? 'أحمد المدير' : 'محمد العميل'),
        email,
        avatar: workerData?.photo,
        role,
      },
      token: `mock_token_${Date.now()}`,
    }))

    dispatch(addToast({ type: 'success', message: 'تم تسجيل الدخول بنجاح!' }))

    const dest = role === 'worker' ? '/worker-dashboard' : role === 'admin' ? '/admin' : '/dashboard'
    navigate(dest)
    return null
  }

  const [error, formAction] = useActionState(loginAction, null)

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-heading font-black text-2xl">م</span>
          </div>
          <h1 className="font-heading font-bold text-2xl text-dark">مرحبًا بعودتك</h1>
          <p className="text-gray-500 text-sm mt-1">سجّل دخولك للمتابعة</p>
        </div>

        {/* Demo accounts */}
        <div className="bg-primary/5 rounded-xl p-3 mb-5">
          <p className="text-xs font-semibold text-primary mb-2">حسابات تجريبية للعرض:</p>
          <div className="flex gap-2 flex-wrap">
            {DEMO_ACCOUNTS.map(acc => (
              <button
                key={acc.role}
                type="button"
                onClick={() => setDemoEmail(acc.email)}
                className="px-3 py-1 rounded-lg bg-white border border-primary/30 text-xs font-medium text-primary hover:bg-primary hover:text-white transition-colors"
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>

        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">البريد الإلكتروني أو الهاتف</label>
            <input
              name="email"
              type="text"
              value={demoEmail}
              onChange={e => setDemoEmail(e.target.value)}
              placeholder="example@email.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              dir="ltr"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">كلمة المرور</label>
            <div className="relative">
              <input
                name="password"
                type={showPass ? 'text' : 'password'}
                defaultValue="password123"
                placeholder="••••••••"
                className="w-full pe-10 px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                dir="ltr"
              />
              <button
                type="button"
                onClick={() => setShowPass(v => !v)}
                className="absolute end-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-danger text-sm text-center bg-red-50 rounded-xl py-2">{error}</p>
          )}

          <SubmitButton />
        </form>

        <p className="text-center text-sm text-gray-500 mt-5">
          ليس لديك حساب؟{' '}
          <Link to="/register" className="text-primary font-semibold hover:underline">إنشاء حساب</Link>
        </p>
      </motion.div>
    </div>
  )
}

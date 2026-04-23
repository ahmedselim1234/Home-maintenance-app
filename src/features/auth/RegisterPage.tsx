import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, User, Briefcase, CheckCircle } from 'lucide-react'
import { login } from './authSlice'
import { addToast } from '../ui/uiSlice'
import { Button } from '../../components/common/Button'
import { workers } from '../../mock/workers'

const baseSchema = z.object({
  name: z.string().min(3, 'الاسم قصير جدًا'),
  email: z.string().email('بريد إلكتروني غير صحيح'),
  phone: z.string().regex(/^01[0-9]{9}$/, 'رقم هاتف مصري غير صحيح'),
  password: z.string().min(8, 'كلمة المرور قصيرة (8 أحرف على الأقل)'),
})

const workerSchema = baseSchema.extend({
  specialty: z.string().min(1, 'اختر التخصص'),
  yearsExp: z.string().min(1, 'أدخل سنوات الخبرة'),
})

type BaseData = z.infer<typeof baseSchema>
type WorkerData = z.infer<typeof workerSchema>

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ]
  const strength = checks.filter(Boolean).length
  const labels = ['ضعيفة جدًا', 'ضعيفة', 'متوسطة', 'قوية', 'قوية جدًا']
  const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-400', 'bg-green-600']

  if (!password) return null

  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= strength ? colors[strength] : 'bg-gray-200'}`} />
        ))}
      </div>
      <p className="text-xs text-gray-500">{labels[strength]}</p>
    </div>
  )
}

function OTPScreen({ onConfirm }: { onConfirm: () => void }) {
  const [otp, setOtp] = useState(['', '', '', ''])
  const [countdown, setCountdown] = useState(3)

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) { clearInterval(timer); onConfirm(); return 0 }
        return c - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [onConfirm])

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-6">
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
        <CheckCircle className="w-8 h-8 text-primary" />
      </div>
      <h2 className="font-heading font-bold text-xl text-dark mb-2">تحقق من رقم هاتفك</h2>
      <p className="text-gray-500 text-sm mb-6">أرسلنا رمزًا مؤلفًا من 4 أرقام إلى رقم هاتفك</p>

      <div className="flex justify-center gap-3 mb-6" dir="ltr">
        {otp.map((_, i) => (
          <input
            key={i}
            type="text"
            maxLength={1}
            value={otp[i]}
            onChange={e => {
              const newOtp = [...otp]
              newOtp[i] = e.target.value
              setOtp(newOtp)
            }}
            className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary"
          />
        ))}
      </div>

      <p className="text-sm text-gray-500">يتم التحقق تلقائيًا خلال <span className="text-primary font-bold">{countdown}</span> ثوانٍ...</p>
    </motion.div>
  )
}

export function RegisterPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [tab, setTab] = useState<'customer' | 'worker'>('customer')
  const [showPass, setShowPass] = useState(false)
  const [showOTP, setShowOTP] = useState(false)
  const [pendingData, setPendingData] = useState<BaseData | WorkerData | null>(null)

  const isWorker = tab === 'worker'
  const schema = isWorker ? workerSchema : baseSchema

  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<WorkerData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema as any),
  })

  const password = watch('password') ?? ''

  const onSubmit = async (data: WorkerData) => {
    await new Promise(r => setTimeout(r, 600))
    setPendingData(data)
    setShowOTP(true)
  }

  const handleOTPConfirm = () => {
    if (!pendingData) return
    const role = isWorker ? 'worker' : 'customer'
    const mockWorker = isWorker ? workers[0] : null
    dispatch(login({
      user: {
        id: `u_${Date.now()}`,
        name: pendingData.name,
        email: pendingData.email,
        phone: pendingData.phone,
        avatar: mockWorker?.photo,
        role,
      },
      token: `mock_token_${Date.now()}`,
    }))
    dispatch(addToast({ type: 'success', message: 'تم إنشاء حسابك بنجاح! مرحبًا بك.' }))
    navigate(isWorker ? '/worker-dashboard' : '/dashboard')
  }

  const specialties = ['سباكة', 'كهرباء', 'دهانات', 'تكييف', 'نجارة', 'تنظيف', 'نقل أثاث', 'أرضيات', 'غاز', 'مكافحة حشرات']

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 w-full max-w-md"
      >
        {showOTP ? (
          <OTPScreen onConfirm={handleOTPConfirm} />
        ) : (
          <>
            <div className="text-center mb-6">
              <h1 className="font-heading font-bold text-2xl text-dark">إنشاء حساب جديد</h1>
              <p className="text-gray-500 text-sm mt-1">انضم إلى منصة الصيانة المنزلية</p>
            </div>

            {/* Tabs */}
            <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
              {[
                { value: 'customer', label: 'عميل', icon: User },
                { value: 'worker', label: 'فني', icon: Briefcase },
              ].map(t => {
                const Icon = t.icon
                return (
                  <button
                    key={t.value}
                    onClick={() => setTab(t.value as 'customer' | 'worker')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold transition-all ${
                      tab === t.value ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {t.label}
                  </button>
                )
              })}
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">الاسم الكامل *</label>
                <input {...register('name')} placeholder="أدخل اسمك الكامل" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
                {errors.name && <p className="text-danger text-xs mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">البريد الإلكتروني *</label>
                <input {...register('email')} type="email" placeholder="example@email.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" dir="ltr" />
                {errors.email && <p className="text-danger text-xs mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">رقم الهاتف *</label>
                <input {...register('phone')} type="tel" placeholder="01xxxxxxxxx" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" dir="ltr" />
                {errors.phone && <p className="text-danger text-xs mt-1">{errors.phone.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">كلمة المرور *</label>
                <div className="relative">
                  <input {...register('password')} type={showPass ? 'text' : 'password'} placeholder="••••••••" className="w-full pe-10 px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" dir="ltr" />
                  <button type="button" onClick={() => setShowPass(v => !v)} className="absolute end-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <PasswordStrength password={password} />
                {errors.password && <p className="text-danger text-xs mt-1">{errors.password.message}</p>}
              </div>

              {/* Worker extra fields */}
              <AnimatePresence>
                {isWorker && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden space-y-4"
                  >
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">التخصص *</label>
                      <select {...register('specialty')} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary bg-white">
                        <option value="">اختر تخصصك</option>
                        {specialties.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      {errors.specialty && <p className="text-danger text-xs mt-1">{errors.specialty.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">سنوات الخبرة *</label>
                      <input {...register('yearsExp')} type="number" min="0" max="50" placeholder="0" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
                      {errors.yearsExp && <p className="text-danger text-xs mt-1">{errors.yearsExp.message}</p>}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <Button type="submit" loading={isSubmitting} className="w-full" size="lg">
                إنشاء الحساب
              </Button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-4">
              لديك حساب بالفعل؟{' '}
              <Link to="/login" className="text-primary font-semibold hover:underline">تسجيل الدخول</Link>
            </p>
          </>
        )}
      </motion.div>
    </div>
  )
}

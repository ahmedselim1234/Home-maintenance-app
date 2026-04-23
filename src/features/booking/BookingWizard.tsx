import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Upload, ArrowRight } from 'lucide-react'
import { useGetWorkerByIdQuery, useCreateBookingMutation } from '../../services/api'
import type { RootState } from '../../app/store'
import { nextStep, prevStep, setField, setAddress, confirmBooking } from './bookingSlice'
import { addToast } from '../../features/ui/uiSlice'
import { StepProgress } from '../../components/booking/StepProgress'
import { CalendarPicker } from '../../components/booking/CalendarPicker'
import { BookingSummary } from '../../components/booking/BookingSummary'
import { Button } from '../../components/common/Button'
import { Skeleton } from '../../components/common/Skeleton'
import { governorates } from '../../mock/cities'
import { cn } from '../../utils/cn'

// Step 1 schema
const step1Schema = z.object({
  serviceId: z.string().min(1, 'اختر الخدمة المطلوبة'),
  description: z.string().min(20, 'يرجى وصف المشكلة بتفصيل أكثر (20 حرف على الأقل)'),
})

// Step 3 schema
const step3Schema = z.object({
  governorate: z.string().min(1, 'اختر المحافظة'),
  city: z.string().min(1, 'اختر المدينة'),
  street: z.string().min(3, 'أدخل اسم الشارع'),
  building: z.string().min(1, 'أدخل رقم العمارة'),
  floor: z.string().min(1, 'أدخل رقم الدور'),
  apartment: z.string().min(1, 'أدخل رقم الشقة'),
})

type Step1Data = z.infer<typeof step1Schema>
type Step3Data = z.infer<typeof step3Schema>

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
}

export function BookingWizard() {
  const { workerId } = useParams<{ workerId: string }>()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { step, formData, confirmedBookingId } = useSelector((state: RootState) => state.booking)
  const [direction, setDirection] = useState(1)
  const [createBooking, { isLoading: isSubmitting }] = useCreateBookingMutation()

  const { data: worker, isLoading } = useGetWorkerByIdQuery(workerId ?? '')

  const form1 = useForm<Step1Data>({ resolver: zodResolver(step1Schema), defaultValues: { serviceId: formData.serviceId, description: formData.description } })
  const form3 = useForm<Step3Data>({ resolver: zodResolver(step3Schema), defaultValues: formData.address })

  const [selectedGov, setSelectedGov] = useState(formData.address.governorate)
  const govData = governorates.find(g => g.name === selectedGov)

  const goNext = () => { setDirection(1); dispatch(nextStep()) }
  const goBack = () => { setDirection(-1); dispatch(prevStep()) }

  const handleStep1Submit = form1.handleSubmit(data => {
    dispatch(setField({ key: 'serviceId', value: data.serviceId }))
    dispatch(setField({ key: 'description', value: data.description }))
    goNext()
  })

  const handleStep3Submit = form3.handleSubmit(data => {
    dispatch(setAddress(data))
    goNext()
  })

  const handleConfirm = async () => {
    try {
      const result = await createBooking({
        workerId: workerId!,
        serviceId: formData.serviceId,
        description: formData.description,
        selectedDate: formData.selectedDate,
        selectedTime: formData.selectedTime,
        address: formData.address,
      }).unwrap()
      dispatch(confirmBooking(result.id))
      dispatch(addToast({ type: 'success', message: 'تم الحجز بنجاح! سيتواصل معك الفني قريبًا.' }))
    } catch {
      dispatch(addToast({ type: 'error', message: 'حدث خطأ. يرجى المحاولة مرة أخرى.' }))
    }
  }

  if (isLoading || !worker) {
    return <div className="max-w-2xl mx-auto px-4 py-8 space-y-4"><Skeleton className="h-12" /><Skeleton className="h-64 rounded-2xl" /></div>
  }

  if (confirmedBookingId) {
    const service = worker.services.find(s => s.name === formData.serviceId) ?? worker.services[0]
    return (
      <div className="max-w-lg mx-auto px-4 py-8">
        <BookingSummary
          worker={worker}
          service={service?.name ?? ''}
          servicePrice={service?.price ?? 0}
          date={formData.selectedDate}
          time={formData.selectedTime}
          address={`${formData.address.street}، ${formData.address.building}`}
          bookingId={confirmedBookingId}
          isConfirmation
        />
        <div className="flex gap-3 mt-6 justify-center">
          <Button onClick={() => navigate('/dashboard')}>عرض حجوزاتي</Button>
          <Button variant="ghost" onClick={() => navigate('/')}>الرئيسية</Button>
        </div>
      </div>
    )
  }

  const selectedService = worker.services.find(s => s.name === formData.serviceId)

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-2xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <Link to={`/workers/${workerId}`} className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
            <ArrowRight className="w-5 h-5 text-gray-600" />
          </Link>
          <div>
            <h1 className="font-heading font-bold text-xl text-dark">حجز خدمة</h1>
            <p className="text-sm text-gray-500">{worker.name} — {worker.specialty}</p>
          </div>
        </div>

        <StepProgress currentStep={step} />

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="p-6"
            >
              {/* Step 1: Service + Description */}
              {step === 1 && (
                <form onSubmit={handleStep1Submit} className="space-y-5">
                  <h2 className="font-heading font-bold text-lg text-dark">اختر الخدمة وصف المشكلة</h2>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">الخدمة المطلوبة *</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {worker.services.map(s => (
                        <label key={s.name} className={cn(
                          'flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all',
                          form1.watch('serviceId') === s.name
                            ? 'border-primary bg-primary/5 text-primary'
                            : 'border-gray-200 hover:border-gray-300'
                        )}>
                          <div className="flex items-center gap-2">
                            <input type="radio" {...form1.register('serviceId')} value={s.name} className="sr-only" />
                            <span className="text-sm font-medium">{s.name}</span>
                          </div>
                          <span className="text-sm font-bold">{s.price} ج.م</span>
                        </label>
                      ))}
                    </div>
                    {form1.formState.errors.serviceId && (
                      <p className="text-danger text-xs mt-1">{form1.formState.errors.serviceId.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">وصف المشكلة *</label>
                    <textarea
                      {...form1.register('description')}
                      rows={4}
                      placeholder="صف المشكلة التي تواجهها بالتفصيل لمساعدة الفني على الاستعداد..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none transition-all"
                    />
                    {form1.formState.errors.description && (
                      <p className="text-danger text-xs mt-1">{form1.formState.errors.description.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">صورة توضيحية (اختياري)</label>
                    <label className="flex flex-col items-center justify-center w-full h-28 rounded-xl border-2 border-dashed border-gray-200 cursor-pointer hover:border-primary transition-colors">
                      {formData.photoPreview ? (
                        <img src={formData.photoPreview} alt="preview" className="h-full object-cover rounded-xl" />
                      ) : (
                        <div className="text-center">
                          <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                          <p className="text-xs text-gray-400">اضغط لرفع صورة</p>
                        </div>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={e => {
                          const file = e.target.files?.[0]
                          if (!file) return
                          const reader = new FileReader()
                          reader.onload = ev => dispatch(setField({ key: 'photoPreview', value: ev.target?.result as string }))
                          reader.readAsDataURL(file)
                        }}
                      />
                    </label>
                  </div>

                  <Button type="submit" className="w-full">التالي</Button>
                </form>
              )}

              {/* Step 2: Date/time */}
              {step === 2 && (
                <div className="space-y-5">
                  <h2 className="font-heading font-bold text-lg text-dark">اختر موعدًا مناسبًا</h2>
                  <CalendarPicker
                    availability={worker.availability}
                    selectedDate={formData.selectedDate}
                    selectedTime={formData.selectedTime}
                    onSelect={(date, time) => {
                      dispatch(setField({ key: 'selectedDate', value: date }))
                      dispatch(setField({ key: 'selectedTime', value: time }))
                    }}
                  />
                  <div className="flex gap-3">
                    <Button variant="ghost" onClick={goBack} className="flex-1">السابق</Button>
                    <Button
                      className="flex-1"
                      disabled={!formData.selectedDate || !formData.selectedTime}
                      onClick={goNext}
                    >
                      التالي
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Address */}
              {step === 3 && (
                <form onSubmit={handleStep3Submit} className="space-y-4">
                  <h2 className="font-heading font-bold text-lg text-dark">عنوان الخدمة</h2>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">المحافظة *</label>
                      <select
                        {...form3.register('governorate')}
                        onChange={e => { form3.setValue('governorate', e.target.value); form3.setValue('city', ''); setSelectedGov(e.target.value) }}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary bg-white"
                      >
                        <option value="">اختر المحافظة</option>
                        {governorates.map(g => <option key={g.id} value={g.name}>{g.name}</option>)}
                      </select>
                      {form3.formState.errors.governorate && <p className="text-danger text-xs mt-1">{form3.formState.errors.governorate.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">المدينة *</label>
                      <select
                        {...form3.register('city')}
                        disabled={!selectedGov}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary bg-white disabled:opacity-50"
                      >
                        <option value="">اختر المدينة</option>
                        {govData?.cities.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                      {form3.formState.errors.city && <p className="text-danger text-xs mt-1">{form3.formState.errors.city.message}</p>}
                    </div>
                  </div>

                  {[
                    { name: 'street' as const, label: 'اسم الشارع *', placeholder: 'شارع...' },
                    { name: 'building' as const, label: 'رقم العمارة *', placeholder: 'عمارة رقم...' },
                    { name: 'floor' as const, label: 'الدور *', placeholder: 'الدور...' },
                    { name: 'apartment' as const, label: 'الشقة *', placeholder: 'شقة رقم...' },
                  ].map(f => (
                    <div key={f.name}>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">{f.label}</label>
                      <input
                        {...form3.register(f.name)}
                        placeholder={f.placeholder}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                      {form3.formState.errors[f.name] && (
                        <p className="text-danger text-xs mt-1">{form3.formState.errors[f.name]?.message}</p>
                      )}
                    </div>
                  ))}

                  <div className="flex gap-3">
                    <Button variant="ghost" type="button" onClick={goBack} className="flex-1">السابق</Button>
                    <Button type="submit" className="flex-1">التالي</Button>
                  </div>
                </form>
              )}

              {/* Step 4: Review */}
              {step === 4 && selectedService && (
                <div className="space-y-5">
                  <h2 className="font-heading font-bold text-lg text-dark">مراجعة وتأكيد</h2>
                  <BookingSummary
                    worker={worker}
                    service={selectedService.name}
                    servicePrice={selectedService.price}
                    date={formData.selectedDate}
                    time={formData.selectedTime}
                    address={`${formData.address.street}، ${formData.address.building}، ${formData.address.city}`}
                  />
                  <div className="flex gap-3">
                    <Button variant="ghost" onClick={goBack} className="flex-1">السابق</Button>
                    <Button onClick={handleConfirm} loading={isSubmitting} className="flex-1">تأكيد الحجز</Button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '../../utils/cn'

const steps = ['الخدمة', 'الموعد', 'العنوان', 'التأكيد']

interface StepProgressProps {
  currentStep: number
}

export function StepProgress({ currentStep }: StepProgressProps) {
  return (
    <div className="relative flex items-center justify-between mb-8">
      {/* Track */}
      <div className="absolute top-5 start-0 end-0 h-0.5 bg-gray-200 -z-10" />
      <motion.div
        className="absolute top-5 start-0 h-0.5 bg-primary -z-10"
        animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        transition={{ duration: 0.4 }}
      />

      {steps.map((label, i) => {
        const stepNum = i + 1
        const done = currentStep > stepNum
        const active = currentStep === stepNum

        return (
          <div key={label} className="flex flex-col items-center gap-2">
            <motion.div
              animate={{
                backgroundColor: done || active ? 'var(--color-primary)' : '#e5e7eb',
                scale: active ? 1.1 : 1,
              }}
              className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors',
                done || active ? 'text-white' : 'text-gray-400'
              )}
            >
              {done ? <Check className="w-5 h-5" /> : stepNum}
            </motion.div>
            <span className={cn('text-xs font-medium', active ? 'text-primary' : 'text-gray-400')}>
              {label}
            </span>
          </div>
        )
      })}
    </div>
  )
}

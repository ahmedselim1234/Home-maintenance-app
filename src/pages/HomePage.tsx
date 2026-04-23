import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Droplets, Zap, PaintBucket, Wind, Hammer, Sparkles,
  Truck, Layers, Flame, Bug, Star, ArrowLeft, CheckCircle,
  ClipboardList, Users, Award
} from 'lucide-react'
import { Button } from '../components/common/Button'
import { StarRating } from '../components/common/StarRating'
import { Footer } from '../components/layout/Footer'
import { useCountUp } from '../hooks/useCountUp'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import { workers } from '../mock/workers'

const categoryIcons: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Droplets, Zap, PaintBucket, Wind, Hammer, Sparkles, Truck, Layers, Flame, Bug
}

const categories = [
  { id: 'plumbing', name: 'سباكة', icon: 'Droplets', color: '#3b82f6', bgColor: '#dbeafe' },
  { id: 'electrical', name: 'كهرباء', icon: 'Zap', color: '#f59e0b', bgColor: '#fef3c7' },
  { id: 'painting', name: 'دهانات', icon: 'PaintBucket', color: '#8b5cf6', bgColor: '#ede9fe' },
  { id: 'ac', name: 'تكييف', icon: 'Wind', color: '#06b6d4', bgColor: '#cffafe' },
  { id: 'carpentry', name: 'نجارة', icon: 'Hammer', color: '#92400e', bgColor: '#fef3c7' },
  { id: 'cleaning', name: 'تنظيف', icon: 'Sparkles', color: '#10b981', bgColor: '#d1fae5' },
  { id: 'moving', name: 'نقل أثاث', icon: 'Truck', color: '#f97316', bgColor: '#ffedd5' },
  { id: 'flooring', name: 'أرضيات', icon: 'Layers', color: '#ec4899', bgColor: '#fce7f3' },
  { id: 'gas', name: 'غاز', icon: 'Flame', color: '#ef4444', bgColor: '#fee2e2' },
  { id: 'pest', name: 'مكافحة حشرات', icon: 'Bug', color: '#6366f1', bgColor: '#e0e7ff' },
]

const steps = [
  { icon: ClipboardList, title: 'اطلب الخدمة', desc: 'اختر الخدمة التي تحتاجها وحدد وقتك المناسب بكل سهولة', step: '١' },
  { icon: Users, title: 'تطابق مع الفني', desc: 'نرسل لك أفضل الفنيين المتاحين في منطقتك مع تقييماتهم وأسعارهم', step: '٢' },
  { icon: CheckCircle, title: 'تم بنجاح!', desc: 'يصل الفني في الوقت المحدد، ينجز العمل، وأنت تدفع بأمان بعد الانتهاء', step: '٣' },
]

const testimonials = [
  { name: 'كريم أحمد', city: 'الجيزة', rating: 5, comment: 'أخيرًا وجدت منصة موثوقة لإيجاد فنيين متخصصين. سعر عادل وخدمة ممتازة. شكرًا جزيلًا على هذا المجهود الرائع.', avatar: 'https://i.pravatar.cc/60?img=12' },
]

const stats = [
  { label: 'مهمة مكتملة', value: 50000, suffix: '+', icon: CheckCircle },
  { label: 'مدينة مصرية', value: 26, suffix: '', icon: Award },
  { label: 'فني موثوق', value: 2000, suffix: '+', icon: Users },
  { label: 'نسبة الرضا', value: 98, suffix: '%', icon: Star },
]

function StatCard({ label, value, suffix, icon: Icon, trigger }: typeof stats[0] & { trigger: boolean }) {
  const count = useCountUp(value, 2000, trigger)
  return (
    <div className="text-center">
      <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-3">
        <Icon className="w-7 h-7 text-white" />
      </div>
      <div className="text-4xl font-heading font-bold text-white mb-1">
        {count.toLocaleString('ar-EG')}{suffix}
      </div>
      <div className="text-white/80 text-sm">{label}</div>
    </div>
  )
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-primary-dark min-h-[85vh] flex items-center">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 start-10 w-72 h-72 rounded-full bg-white blur-3xl" />
        <div className="absolute bottom-10 end-10 w-96 h-96 rounded-full bg-accent blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
            <Star className="w-4 h-4 fill-accent text-accent" />
            منصة الصيانة الأولى في مصر
          </div>
          <h1 className="font-heading font-black text-white text-5xl sm:text-6xl md:text-7xl leading-tight mb-6">
            صيانة منزلك
            <br />
            <span className="text-accent">بكل سهولة</span>
          </h1>
          <p className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            تواصل مع أفضل فنيي الصيانة المنزلية في مصر. موثوقون، محترفون، وبأسعار شفافة. كل ما تحتاجه في مكان واحد.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/services">
              <Button size="lg" variant="accent" className="gap-2 shadow-xl shadow-accent/30">
                احجز خدمة الآن
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/register">
              <Button size="lg" variant="secondary" className="border-2 border-white/30 bg-white/10 text-white hover:bg-white hover:text-primary backdrop-blur-sm">
                انضم كفني
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Floating worker cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto"
        >
          {workers.slice(0, 3).map(w => (
            <div key={w.id} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-start border border-white/20">
              <div className="flex items-center gap-3 mb-2">
                <img src={w.photo} alt={w.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-white font-semibold text-sm">{w.name}</p>
                  <p className="text-white/70 text-xs">{w.specialty}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                  <span className="text-white text-xs font-medium">{w.rating}</span>
                </div>
                <span className="text-white/80 text-xs">{w.hourlyRate} ج.م/ساعة</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function CategoriesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-dark mb-4">خدماتنا المتنوعة</h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">كل ما تحتاجه لمنزلك في مكان واحد. اختر الخدمة المطلوبة وابدأ فورًا.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((cat, i) => {
            const Icon = categoryIcons[cat.icon]
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/services?category=${cat.id}`}
                  className="flex flex-col items-center gap-3 p-5 rounded-2xl border border-gray-100 hover:border-primary hover:shadow-lg transition-all duration-300 group bg-white"
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: cat.bgColor }}
                  >
                    <Icon className="w-7 h-7" style={{ color: cat.color }} />
                  </div>
                  <span className="font-semibold text-gray-700 text-sm text-center group-hover:text-primary transition-colors">
                    {cat.name}
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 bg-bg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-dark mb-4">كيف يعمل النظام؟</h2>
          <p className="text-gray-500 text-lg">ثلاث خطوات بسيطة للحصول على الخدمة التي تحتاجها</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 start-1/4 end-1/4 h-0.5 bg-primary/20" />
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex flex-col items-center text-center"
              >
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-10 h-10 text-primary" />
                  </div>
                  <div className="absolute -top-2 -start-2 w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{step.step}</span>
                  </div>
                </div>
                <h3 className="font-heading font-bold text-xl text-dark mb-3">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function FeaturedWorkersSection() {
  const featuredWorkers = workers.filter(w => w.isVerified).slice(0, 6)

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-dark mb-2">فنيون مميزون</h2>
            <p className="text-gray-500">أفضل الفنيين المعتمدين والموثوقين على المنصة</p>
          </div>
          <Link to="/services" className="hidden sm:flex items-center gap-1 text-primary font-semibold hover:underline">
            عرض الكل <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <motion.div
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory"
          drag="x"
          dragConstraints={{ left: -800, right: 0 }}
          style={{ cursor: 'grab' }}
        >
          {featuredWorkers.map(w => (
            <motion.div
              key={w.id}
              className="shrink-0 w-72 snap-start bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow p-5"
              whileHover={{ y: -4 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                  <img src={w.photo} alt={w.name} className="w-16 h-16 rounded-full object-cover" />
                  {w.isVerified && (
                    <div className="absolute -bottom-1 -end-1 w-5 h-5 rounded-full bg-primary flex items-center justify-center border-2 border-white">
                      <CheckCircle className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-semibold text-dark">{w.name}</h4>
                  <p className="text-sm text-gray-500">{w.specialty}</p>
                  <p className="text-xs text-gray-400">{w.city}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1">
                  <StarRating rating={w.rating} size="sm" />
                  <span className="text-xs text-gray-500 mr-1">({w.reviewsCount})</span>
                </div>
                <span className="text-primary font-bold text-sm">{w.hourlyRate} ج.م/ساعة</span>
              </div>
              <Link to={`/workers/${w.id}`}>
                <Button size="sm" className="w-full">احجز الآن</Button>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section className="py-20 bg-bg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-dark mb-4">ماذا قال عملاؤنا؟</h2>
          <p className="text-gray-500 text-lg">آراء حقيقية من عملاء استخدموا المنصة</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-dark">{t.name}</p>
                  <p className="text-sm text-gray-400">{t.city}</p>
                </div>
              </div>
              <StarRating rating={t.rating} size="sm" />
              <p className="text-gray-600 mt-3 leading-relaxed text-sm">"{t.comment}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function StatsSection() {
  const { ref, isIntersecting } = useIntersectionObserver()

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-20 bg-gradient-to-r from-primary to-primary-dark">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(stat => (
            <StatCard key={stat.label} {...stat} trigger={isIntersecting} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <CategoriesSection />
      <HowItWorksSection />
      <FeaturedWorkersSection />
      <TestimonialsSection />
      <StatsSection />
      <Footer />
    </div>
  )
}

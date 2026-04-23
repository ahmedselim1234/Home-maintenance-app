import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { useOptimistic } from 'react'
import {
  CheckCircle, Heart, MapPin, Star, Briefcase, Clock,
  ChevronRight, ChevronLeft, ArrowLeft
} from 'lucide-react'
import { useGetWorkerByIdQuery, useGetReviewsQuery } from '../../services/api'
import type { RootState } from '../../app/store'
import { toggleFavorite } from '../../features/favorites/favoritesSlice'
import { CalendarPicker } from '../../components/booking/CalendarPicker'
import { StarRating } from '../../components/common/StarRating'
import { Skeleton } from '../../components/common/Skeleton'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Footer } from '../../components/layout/Footer'
import { formatArabicDate, formatRelativeDate } from '../../utils/formatDate'
import { formatPrice } from '../../utils/formatPrice'
import { cn } from '../../utils/cn'
import { workers } from '../../mock/workers'

function RatingBar({ stars, count, total }: { stars: number; count: number; total: number }) {
  const pct = total ? Math.round((count / total) * 100) : 0
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-gray-500 w-5">{stars}</span>
      <Star className="w-3.5 h-3.5 fill-accent text-accent shrink-0" />
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-full bg-accent rounded-full"
        />
      </div>
      <span className="text-xs text-gray-400 w-6">{count}</span>
    </div>
  )
}

export function WorkerProfile() {
  const { id } = useParams<{ id: string }>()
  const dispatch = useDispatch()
  const favoriteIds = useSelector((state: RootState) => state.favorites.favoriteIds)
  const isFav = favoriteIds.includes(id ?? '')
  const [optimisticFav, toggleOptimistic] = useOptimistic(isFav, (_, v: boolean) => v)
  const [reviewPage, setReviewPage] = useState(1)
  const [starFilter, setStarFilter] = useState<number | undefined>()
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')

  const { data: worker, isLoading } = useGetWorkerByIdQuery(id ?? '')
  const { data: reviewsData } = useGetReviewsQuery(
    { workerId: id ?? '', page: reviewPage, rating: starFilter },
    { skip: !id }
  )

  const handleFav = () => {
    toggleOptimistic(!optimisticFav)
    dispatch(toggleFavorite(id ?? ''))
  }

  if (isLoading || !worker) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-4">
        <Skeleton className="h-48 rounded-2xl" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    )
  }

  const ratingCounts = [5, 4, 3, 2, 1].map(s => ({
    stars: s,
    count: Math.round(worker.reviewsCount * (s === 5 ? 0.55 : s === 4 ? 0.3 : s === 3 ? 0.1 : 0.03)),
  }))

  const similarWorkers = workers.filter(w => w.categoryId === worker.categoryId && w.id !== worker.id).slice(0, 4)

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="relative shrink-0">
              <img src={worker.photo} alt={worker.name} className="w-28 h-28 rounded-2xl object-cover shadow-lg" />
              {worker.isVerified && (
                <div className="absolute -bottom-2 -end-2 w-7 h-7 rounded-full bg-primary border-2 border-white flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              )}
            </div>

            <div className="flex-1">
              <div className="flex items-start justify-between flex-wrap gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="font-heading font-bold text-2xl text-dark">{worker.name}</h1>
                    {worker.isVerified && <Badge color="primary">موثّق</Badge>}
                  </div>
                  <Badge color="gray" className="mb-3">{worker.specialty}</Badge>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-primary" />{worker.city}، {worker.governorate}</span>
                    <span className="flex items-center gap-1"><Briefcase className="w-4 h-4 text-primary" />{worker.yearsExp} سنة خبرة</span>
                    <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-primary" />{worker.completedJobs} مهمة مكتملة</span>
                  </div>
                </div>
                <button onClick={handleFav} className="p-2 rounded-xl border border-gray-200 hover:border-red-300 transition-colors">
                  <Heart className={cn('w-5 h-5', optimisticFav ? 'fill-red-500 text-red-500' : 'text-gray-400')} />
                </button>
              </div>

              <div className="flex items-center gap-3 mt-4">
                <StarRating rating={worker.rating} size="md" showValue />
                <span className="text-sm text-gray-400">({worker.reviewsCount} تقييم)</span>
                <span className="text-primary font-bold text-lg">{worker.hourlyRate} ج.م/ساعة</span>
              </div>
            </div>
          </div>

          <p className="text-gray-600 mt-4 leading-relaxed">{worker.bio}</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Services */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="font-heading font-bold text-xl text-dark mb-4">الخدمات والأسعار</h2>
            <div className="space-y-2">
              {worker.services.map(s => (
                <div key={s.name} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <span className="text-gray-700">{s.name}</span>
                  <span className="font-semibold text-primary">{formatPrice(s.price)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Rating breakdown */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="font-heading font-bold text-xl text-dark mb-4">توزيع التقييمات</h2>
            <div className="flex gap-6 items-center">
              <div className="text-center shrink-0">
                <p className="font-heading font-black text-5xl text-dark">{worker.rating}</p>
                <StarRating rating={worker.rating} size="sm" />
                <p className="text-xs text-gray-400 mt-1">{worker.reviewsCount} تقييم</p>
              </div>
              <div className="flex-1 space-y-2">
                {ratingCounts.map(rc => (
                  <RatingBar key={rc.stars} {...rc} total={worker.reviewsCount} />
                ))}
              </div>
            </div>
          </div>

          {/* Availability calendar */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="font-heading font-bold text-xl text-dark mb-4">مواعيد الإتاحة</h2>
            <CalendarPicker
              availability={worker.availability}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onSelect={(date, time) => { setSelectedDate(date); setSelectedTime(time) }}
            />
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="font-heading font-bold text-xl text-dark mb-4">التقييمات</h2>
            <div className="flex gap-2 mb-5 flex-wrap">
              {[undefined, 5, 4, 3, 2, 1].map(r => (
                <button
                  key={String(r)}
                  onClick={() => { setStarFilter(r); setReviewPage(1) }}
                  className={cn(
                    'px-3 py-1 rounded-full text-sm font-medium border transition-colors',
                    starFilter === r ? 'bg-primary text-white border-primary' : 'border-gray-200 text-gray-600 hover:border-primary'
                  )}
                >
                  {r === undefined ? 'الكل' : `${r} نجوم`}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {reviewsData?.data.map(review => (
                <div key={review.id} className="pb-4 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-3 mb-2">
                    <img src={review.userAvatar} alt={review.userName} className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <p className="font-semibold text-sm text-dark">{review.userName}</p>
                      <p className="text-xs text-gray-400">{formatRelativeDate(review.date)}</p>
                    </div>
                    <StarRating rating={review.rating} size="sm" />
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
                </div>
              ))}
            </div>

            {reviewsData && reviewsData.total > 5 && (
              <div className="flex items-center justify-center gap-3 mt-4">
                <button onClick={() => setReviewPage(p => Math.max(1, p - 1))} disabled={reviewPage === 1} className="p-2 rounded-lg border border-gray-200 disabled:opacity-40">
                  <ChevronRight className="w-4 h-4" />
                </button>
                <span className="text-sm text-gray-500">{reviewPage} / {Math.ceil(reviewsData.total / 5)}</span>
                <button onClick={() => setReviewPage(p => p + 1)} disabled={reviewPage >= Math.ceil(reviewsData.total / 5)} className="p-2 rounded-lg border border-gray-200 disabled:opacity-40">
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right column — sticky book CTA */}
        <div className="space-y-5">
          <motion.div
            className="bg-white rounded-2xl border border-gray-100 p-5 sticky top-24"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <p className="font-heading font-bold text-xl text-dark mb-1">احجز الآن</p>
            <p className="text-sm text-gray-500 mb-4">سعر الساعة: <span className="text-primary font-bold">{worker.hourlyRate} ج.م</span></p>

            {selectedDate && selectedTime && (
              <div className="bg-primary/5 rounded-xl p-3 mb-4 text-sm">
                <p className="text-primary font-semibold mb-1">الموعد المختار:</p>
                <p className="text-gray-700">{formatArabicDate(selectedDate)} — {selectedTime}</p>
              </div>
            )}

            <Link to={`/book/${worker.id}`}>
              <Button className="w-full" size="lg">احجز خدمة</Button>
            </Link>
            <p className="text-xs text-center text-gray-400 mt-3">
              <Clock className="w-3 h-3 inline ml-1" />
              الدفع بعد إتمام الخدمة
            </p>
          </motion.div>

          {/* Similar workers */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="font-heading font-semibold text-dark mb-3">فنيون مشابهون</h3>
            <div className="space-y-3">
              {similarWorkers.map(w => (
                <Link key={w.id} to={`/workers/${w.id}`} className="flex items-center gap-3 hover:bg-gray-50 rounded-xl p-2 transition-colors">
                  <img src={w.photo} alt={w.name} className="w-10 h-10 rounded-full object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-dark truncate">{w.name}</p>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-accent text-accent" />
                      <span className="text-xs text-gray-500">{w.rating}</span>
                    </div>
                  </div>
                  <ArrowLeft className="w-4 h-4 text-gray-300 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

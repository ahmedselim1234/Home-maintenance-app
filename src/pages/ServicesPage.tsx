import { useState, useRef, useCallback } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, Heart, MapPin, Grid3X3, Map, X, CheckCircle } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { useOptimistic } from 'react'
import { useGetWorkersQuery } from '../services/api'
import type { WorkerFilters } from '../services/api'
import type { Worker } from '../mock/workers'
import type { RootState } from '../app/store'
import { toggleFavorite } from '../features/favorites/favoritesSlice'
import { WorkerCardSkeleton } from '../components/common/Skeleton'
import { StarRating } from '../components/common/StarRating'
import { Button } from '../components/common/Button'
import { Badge } from '../components/common/Badge'
import { Footer } from '../components/layout/Footer'
import { useDebounce } from '../hooks/useDebounce'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import { cn } from '../utils/cn'

const cities = ['القاهرة', 'الجيزة', 'الإسكندرية', 'الشرقية', 'الدقهلية', 'الغربية']

function WorkerCard({ worker }: { worker: Worker }) {
  const dispatch = useDispatch()
  const favoriteIds = useSelector((state: RootState) => state.favorites.favoriteIds)
  const isFav = favoriteIds.includes(worker.id)
  const [optimisticFav, toggleOptimistic] = useOptimistic(isFav, (_, newVal: boolean) => newVal)

  const handleFav = () => {
    toggleOptimistic(!optimisticFav)
    dispatch(toggleFavorite(worker.id))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group"
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img src={worker.photo} alt={worker.name} className="w-14 h-14 rounded-full object-cover" />
              {worker.isVerified && (
                <div className="absolute -bottom-1 -end-1 w-5 h-5 rounded-full bg-primary border-2 border-white flex items-center justify-center">
                  <CheckCircle className="w-3 h-3 text-white" />
                </div>
              )}
            </div>
            <div>
              <h3 className="font-semibold text-dark text-sm">{worker.name}</h3>
              <Badge color="primary" className="mt-0.5">{worker.specialty}</Badge>
            </div>
          </div>
          <button
            onClick={handleFav}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Heart className={cn('w-5 h-5 transition-colors', optimisticFav ? 'fill-red-500 text-red-500' : 'text-gray-400')} />
          </button>
        </div>

        <div className="flex items-center gap-2 mb-2">
          <StarRating rating={worker.rating} size="sm" />
          <span className="text-xs font-semibold text-gray-700">{worker.rating}</span>
          <span className="text-xs text-gray-400">({worker.reviewsCount} تقييم)</span>
        </div>

        <div className="flex items-center gap-1 text-xs text-gray-400 mb-4">
          <MapPin className="w-3.5 h-3.5" />
          <span>{worker.city}، {worker.governorate}</span>
          <span className="mx-1">·</span>
          <span>{worker.yearsExp} سنة خبرة</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-400">السعر/ساعة</span>
            <p className="font-bold text-primary">{worker.hourlyRate} ج.م</p>
          </div>
          <Link to={`/workers/${worker.id}`}>
            <Button size="sm">احجز الآن</Button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid')
  const [page, setPage] = useState(1)
  const [allWorkers, setAllWorkers] = useState<Worker[]>([])
  const sentinelRef = useRef<HTMLDivElement>(null)
  const debouncedSearch = useDebounce(search, 300)

  const filters: WorkerFilters = {
    category: searchParams.get('category') || undefined,
    city: searchParams.get('city') || undefined,
    minRating: searchParams.get('minRating') ? Number(searchParams.get('minRating')) : undefined,
    maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
    search: debouncedSearch || undefined,
    sortBy: (searchParams.get('sort') as WorkerFilters['sortBy']) || 'rating',
  }

  const { data, isFetching } = useGetWorkersQuery({ page, filters })

  // Accumulate pages for infinite scroll
  const handleLoadMore = useCallback(() => {
    if (data?.hasMore && !isFetching) {
      setPage(p => p + 1)
      setAllWorkers(prev => [...prev, ...(data?.data ?? [])])
    }
  }, [data, isFetching])

  const { ref: intersectRef, isIntersecting } = useIntersectionObserver()
  if (isIntersecting) handleLoadMore()

  const displayWorkers = page === 1 ? (data?.data ?? []) : allWorkers

  const setFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams)
    if (value) params.set(key, value)
    else params.delete(key)
    setSearchParams(params)
    setPage(1)
    setAllWorkers([])
  }

  const clearFilters = () => {
    setSearchParams({})
    setSearch('')
    setPage(1)
    setAllWorkers([])
  }

  const hasFilters = searchParams.size > 0 || search

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-48">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="ابحث عن فني أو خدمة..."
              className="w-full pe-4 ps-10 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>

          {/* Sort */}
          <select
            value={searchParams.get('sort') || 'rating'}
            onChange={e => setFilter('sort', e.target.value)}
            className="px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary bg-white"
          >
            <option value="rating">الأعلى تقييمًا</option>
            <option value="price_asc">أقل سعرًا</option>
            <option value="price_desc">أعلى سعرًا</option>
          </select>

          {/* View toggle */}
          <div className="flex rounded-xl border border-gray-200 overflow-hidden">
            <button onClick={() => setViewMode('grid')} className={cn('p-2', viewMode === 'grid' ? 'bg-primary text-white' : 'hover:bg-gray-100 text-gray-500')}>
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button onClick={() => setViewMode('map')} className={cn('p-2', viewMode === 'map' ? 'bg-primary text-white' : 'hover:bg-gray-100 text-gray-500')}>
              <Map className="w-4 h-4" />
            </button>
          </div>

          {hasFilters && (
            <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-danger hover:underline">
              <X className="w-3.5 h-3.5" /> مسح الفلاتر
            </button>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 flex gap-6">
        {/* Filter Sidebar */}
        <aside className="hidden lg:block w-56 shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 sticky top-36">
            <div className="flex items-center gap-2 mb-5">
              <SlidersHorizontal className="w-4 h-4 text-primary" />
              <h3 className="font-semibold text-dark">الفلاتر</h3>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">المدينة</label>
                <select
                  value={searchParams.get('city') || ''}
                  onChange={e => setFilter('city', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-primary bg-white"
                >
                  <option value="">جميع المدن</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">أدنى تقييم</label>
                <div className="space-y-1">
                  {[4, 3, 2].map(r => (
                    <label key={r} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="rating"
                        value={r}
                        checked={Number(searchParams.get('minRating')) === r}
                        onChange={() => setFilter('minRating', String(r))}
                        className="accent-primary"
                      />
                      <StarRating rating={r} size="sm" />
                      <span className="text-xs text-gray-500">وأعلى</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">
                  أقصى سعر: {searchParams.get('maxPrice') || 500} ج.م/ساعة
                </label>
                <input
                  type="range"
                  min={50}
                  max={500}
                  step={50}
                  value={searchParams.get('maxPrice') || 500}
                  onChange={e => setFilter('maxPrice', e.target.value)}
                  className="w-full accent-primary"
                />
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0">
          {viewMode === 'map' ? (
            <div className="bg-white rounded-2xl border border-gray-100 h-96 flex items-center justify-center text-gray-400">
              <div className="text-center">
                <Map className="w-16 h-16 mx-auto mb-3 text-primary/30" />
                <p className="font-semibold text-gray-500">خريطة تفاعلية</p>
                <p className="text-sm">عرض الفنيين على خريطة مصر</p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-500">
                  {isFetching ? 'جاري البحث...' : `${data?.total ?? 0} فني متاح`}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {isFetching && page === 1
                  ? Array.from({ length: 6 }).map((_, i) => <WorkerCardSkeleton key={i} />)
                  : displayWorkers.map(w => <WorkerCard key={w.id} worker={w} />)
                }
              </div>

              {/* Infinite scroll sentinel */}
              <div
                ref={el => {
                  sentinelRef.current = el
                  ;(intersectRef as React.MutableRefObject<HTMLElement | null>).current = el
                }}
                className="h-10 flex items-center justify-center mt-4"
              >
                {isFetching && page > 1 && (
                  <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                )}
              </div>
            </>
          )}
        </main>
      </div>
      <Footer />
    </div>
  )
}

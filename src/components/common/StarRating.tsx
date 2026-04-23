import { Star } from 'lucide-react'
import { cn } from '../../utils/cn'

interface StarRatingProps {
  rating: number
  max?: number
  size?: 'sm' | 'md' | 'lg'
  interactive?: boolean
  onRate?: (rating: number) => void
  showValue?: boolean
}

const sizeMap = { sm: 'w-3.5 h-3.5', md: 'w-5 h-5', lg: 'w-6 h-6' }

export function StarRating({ rating, max = 5, size = 'md', interactive, onRate, showValue }: StarRatingProps) {
  const starSize = sizeMap[size]

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, i) => {
        const filled = rating >= i + 1
        const half = !filled && rating >= i + 0.5

        return (
          <button
            key={i}
            type="button"
            disabled={!interactive}
            onClick={() => onRate?.(i + 1)}
            className={cn('relative', interactive && 'cursor-pointer hover:scale-110 transition-transform')}
          >
            <Star
              className={cn(
                starSize,
                filled || half ? 'text-accent fill-accent' : 'text-gray-300 fill-gray-300'
              )}
            />
            {half && (
              <Star
                className={cn(starSize, 'absolute inset-0 text-gray-300 fill-gray-300')}
                style={{ clipPath: 'inset(0 50% 0 0)' }}
              />
            )}
          </button>
        )
      })}
      {showValue && (
        <span className="text-sm font-semibold text-gray-700 mr-1">{rating.toFixed(1)}</span>
      )}
    </div>
  )
}

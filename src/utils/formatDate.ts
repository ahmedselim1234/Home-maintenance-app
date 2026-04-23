import { format, formatDistanceToNow, parseISO } from 'date-fns'
import { ar } from 'date-fns/locale'

export function formatArabicDate(dateStr: string): string {
  try {
    return format(parseISO(dateStr), 'dd MMMM yyyy', { locale: ar })
  } catch {
    return dateStr
  }
}

export function formatRelativeDate(dateStr: string): string {
  try {
    return formatDistanceToNow(parseISO(dateStr), { addSuffix: true, locale: ar })
  } catch {
    return dateStr
  }
}

export function formatShortDate(dateStr: string): string {
  try {
    return format(parseISO(dateStr), 'dd/MM/yyyy', { locale: ar })
  } catch {
    return dateStr
  }
}

export function getDayName(dateStr: string): string {
  try {
    return format(parseISO(dateStr), 'EEEE', { locale: ar })
  } catch {
    return ''
  }
}

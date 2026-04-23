export function formatPrice(amount: number): string {
  return `${amount.toLocaleString('ar-EG')} ج.م`
}

export function formatPricePerHour(amount: number): string {
  return `${amount.toLocaleString('ar-EG')} ج.م/ساعة`
}

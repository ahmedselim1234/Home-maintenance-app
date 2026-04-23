export interface EarningsDataPoint {
  label: string
  amount: number
  jobs: number
}

export const weeklyEarnings: EarningsDataPoint[] = [
  { label: 'السبت', amount: 850, jobs: 5 },
  { label: 'الأحد', amount: 1200, jobs: 7 },
  { label: 'الإثنين', amount: 650, jobs: 4 },
  { label: 'الثلاثاء', amount: 1400, jobs: 8 },
  { label: 'الأربعاء', amount: 900, jobs: 6 },
  { label: 'الخميس', amount: 1100, jobs: 6 },
]

export const monthlyEarnings: EarningsDataPoint[] = [
  { label: 'يناير 2024', amount: 8500, jobs: 52 },
  { label: 'فبراير 2024', amount: 7200, jobs: 44 },
  { label: 'مارس 2024', amount: 9800, jobs: 61 },
  { label: 'أبريل 2024', amount: 11200, jobs: 70 },
  { label: 'مايو 2024', amount: 10500, jobs: 65 },
  { label: 'يونيو 2024', amount: 8900, jobs: 55 },
  { label: 'يوليو 2024', amount: 7800, jobs: 48 },
  { label: 'أغسطس 2024', amount: 9200, jobs: 57 },
  { label: 'سبتمبر 2024', amount: 10800, jobs: 67 },
  { label: 'أكتوبر 2024', amount: 12500, jobs: 78 },
  { label: 'نوفمبر 2024', amount: 11900, jobs: 74 },
  { label: 'ديسمبر 2024', amount: 13200, jobs: 82 },
]

export interface PayoutRecord {
  id: string
  date: string
  amount: number
  method: string
  status: 'completed' | 'pending'
}

export const payouts: PayoutRecord[] = [
  { id: 'p1', date: '2025-01-20', amount: 6100, method: 'محفظة فودافون كاش', status: 'completed' },
  { id: 'p2', date: '2025-01-13', amount: 5800, method: 'تحويل بنكي', status: 'completed' },
  { id: 'p3', date: '2025-01-06', amount: 4900, method: 'محفظة فودافون كاش', status: 'completed' },
  { id: 'p4', date: '2024-12-30', amount: 7200, method: 'تحويل بنكي', status: 'completed' },
  { id: 'p5', date: '2024-12-23', amount: 5500, method: 'محفظة فودافون كاش', status: 'pending' },
]

import { cache } from 'react'

export interface Category {
  id: string
  name: string
  icon: string
  color: string
  bgColor: string
  workersCount: number
  description: string
}

export const categories: Category[] = [
  { id: 'plumbing', name: 'سباكة', icon: 'Droplets', color: '#3b82f6', bgColor: '#dbeafe', workersCount: 48, description: 'إصلاح تسربات المياه والصرف الصحي' },
  { id: 'electrical', name: 'كهرباء', icon: 'Zap', color: '#f59e0b', bgColor: '#fef3c7', workersCount: 62, description: 'تركيب وإصلاح الأجهزة الكهربائية' },
  { id: 'painting', name: 'دهانات', icon: 'PaintBucket', color: '#8b5cf6', bgColor: '#ede9fe', workersCount: 35, description: 'دهان الجدران والأسطح الداخلية والخارجية' },
  { id: 'ac', name: 'تكييف', icon: 'Wind', color: '#06b6d4', bgColor: '#cffafe', workersCount: 41, description: 'تركيب وصيانة أجهزة التكييف' },
  { id: 'carpentry', name: 'نجارة', icon: 'Hammer', color: '#92400e', bgColor: '#fef3c7', workersCount: 29, description: 'تصنيع وإصلاح الأثاث الخشبي' },
  { id: 'cleaning', name: 'تنظيف', icon: 'Sparkles', color: '#10b981', bgColor: '#d1fae5', workersCount: 73, description: 'تنظيف المنازل والمكاتب والشقق' },
  { id: 'moving', name: 'نقل أثاث', icon: 'Truck', color: '#f97316', bgColor: '#ffedd5', workersCount: 22, description: 'نقل وتغليف الأثاث والمقتنيات' },
  { id: 'flooring', name: 'أرضيات', icon: 'Layers', color: '#ec4899', bgColor: '#fce7f3', workersCount: 18, description: 'تركيب وصيانة الأرضيات والسيراميك' },
  { id: 'gas', name: 'غاز', icon: 'Flame', color: '#ef4444', bgColor: '#fee2e2', workersCount: 31, description: 'تركيب وصيانة خطوط الغاز والأجهزة' },
  { id: 'pest', name: 'مكافحة حشرات', icon: 'Bug', color: '#6366f1', bgColor: '#e0e7ff', workersCount: 27, description: 'رش ومكافحة الحشرات والقوارض' },
]

export const getCategories = cache(() => categories)

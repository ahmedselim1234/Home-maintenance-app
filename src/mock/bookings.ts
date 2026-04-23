export type BookingStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'

export interface Booking {
  id: string
  workerId: string
  workerName: string
  workerPhoto: string
  userId: string
  service: string
  status: BookingStatus
  date: string
  time: string
  address: string
  city: string
  price: number
  notes: string
  createdAt: string
}

export const bookings: Booking[] = [
  { id: 'b1', workerId: 'w1', workerName: 'أحمد محمد السيد', workerPhoto: 'https://i.pravatar.cc/40?img=11', userId: 'current', service: 'إصلاح تسريب مياه', status: 'completed', date: '2025-01-10', time: '10:00', address: 'شارع الأمير عبدالعزيز، شقة 5، عمارة النزهة', city: 'حي النزهة', price: 200, notes: 'تسريب في الحمام الرئيسي', createdAt: '2025-01-08' },
  { id: 'b2', workerId: 'w2', workerName: 'محمود عبد الرحمن', workerPhoto: 'https://i.pravatar.cc/40?img=12', userId: 'current', service: 'تركيب لوحة توزيع', status: 'completed', date: '2024-12-20', time: '09:00', address: 'شارع الملك عبدالله، فيلا 12', city: 'حي الملقا', price: 600, notes: 'تغيير اللوحة القديمة بأخرى جديدة', createdAt: '2024-12-18' },
  { id: 'b3', workerId: 'w6', workerName: 'سلطان خالد الغامدي', workerPhoto: 'https://i.pravatar.cc/40?img=57', userId: 'current', service: 'تنظيف شقة', status: 'confirmed', date: '2025-01-25', time: '11:00', address: 'شارع الأمير سلطان، شقة 8، الدور الثاني', city: 'حي الروضة', price: 400, notes: 'تنظيف شامل قبل الانتقال', createdAt: '2025-01-20' },
  { id: 'b4', workerId: 'w4', workerName: 'طارق إبراهيم مصطفى', workerPhoto: 'https://i.pravatar.cc/40?img=14', userId: 'current', service: 'صيانة وتنظيف تكييف', status: 'pending', date: '2025-01-28', time: '13:00', address: 'شارع الملك فهد، شقة 3، الدور الرابع', city: 'حي العليا', price: 250, notes: 'التكييف لا يبرد بشكل جيد', createdAt: '2025-01-22' },
  { id: 'b5', workerId: 'w3', workerName: 'كريم حسن علي', workerPhoto: 'https://i.pravatar.cc/40?img=13', userId: 'current', service: 'دهان غرفة كاملة', status: 'cancelled', date: '2024-11-15', time: '09:00', address: 'شارع التحليه، شقة 7', city: 'حي الزهراء', price: 800, notes: 'غرفة النوم الرئيسية', createdAt: '2024-11-10' },
  { id: 'b6', workerId: 'w9', workerName: 'سعيد محمود الحسيني', workerPhoto: 'https://i.pravatar.cc/40?img=68', userId: 'current', service: 'تركيب بوتاجاز', status: 'completed', date: '2024-12-05', time: '14:00', address: 'شارع الأمير ماجد، شقة 2', city: 'حي الصفا', price: 200, notes: 'تركيب بوتاجاز جديد', createdAt: '2024-12-03' },
  { id: 'b7', workerId: 'w12', workerName: 'فهد عبد الله الزهراني', workerPhoto: 'https://i.pravatar.cc/40?img=58', userId: 'current', service: 'تنظيف منزلي شامل', status: 'confirmed', date: '2025-02-01', time: '10:00', address: 'شارع إبراهيم الخليل، شقة 15', city: 'مكة المكرمة', price: 600, notes: 'تنظيف فيلا 3 طوابق', createdAt: '2025-01-24' },
  { id: 'b8', workerId: 'w7', workerName: 'حسام الدين نور', workerPhoto: 'https://i.pravatar.cc/40?img=17', userId: 'current', service: 'نقل شقة كبيرة', status: 'pending', date: '2025-02-05', time: '09:00', address: 'شارع الفيصلية، كمبوند النخيل', city: 'حي الفيصلية', price: 1500, notes: 'نقل من جدة إلى الرياض', createdAt: '2025-01-23' },
  { id: 'b9', workerId: 'w10', workerName: 'وليد ناصر الدين', workerPhoto: 'https://i.pravatar.cc/40?img=69', userId: 'current', service: 'رش شقة', status: 'in_progress', date: '2025-01-23', time: '15:00', address: 'شارع الورود، شقة 22', city: 'حي الورود', price: 300, notes: 'ظهور نمل أبيض', createdAt: '2025-01-22' },
  { id: 'b10', workerId: 'w8', workerName: 'إبراهيم عبد الله الغني', workerPhoto: 'https://i.pravatar.cc/40?img=18', userId: 'current', service: 'تركيب سيراميك', status: 'completed', date: '2024-10-20', time: '09:00', address: 'شارع الخليج العربي، الدمام', city: 'الدمام', price: 750, notes: 'تركيب سيراميك المطبخ والحمامين', createdAt: '2024-10-18' },
  { id: 'b11', workerId: 'w1', workerName: 'أحمد محمد السيد', workerPhoto: 'https://i.pravatar.cc/40?img=11', userId: 'other', service: 'تركيب سخان', status: 'confirmed', date: '2025-01-26', time: '10:00', address: 'شارع صلاح الدين، الدور الثاني', city: 'حي النزهة', price: 350, notes: '', createdAt: '2025-01-24' },
  { id: 'b12', workerId: 'w1', workerName: 'أحمد محمد السيد', workerPhoto: 'https://i.pravatar.cc/40?img=11', userId: 'other', service: 'صيانة دورية', status: 'pending', date: '2025-01-29', time: '13:00', address: 'شارع الملك سلمان', city: 'حي النزهة', price: 150, notes: '', createdAt: '2025-01-23' },
  { id: 'b13', workerId: 'w2', workerName: 'محمود عبد الرحمن', workerPhoto: 'https://i.pravatar.cc/40?img=12', userId: 'other', service: 'تمديدات كهربائية', status: 'in_progress', date: '2025-01-23', time: '09:00', address: 'شارع الأمير محمد', city: 'حي الملقا', price: 400, notes: '', createdAt: '2025-01-22' },
  { id: 'b14', workerId: 'w2', workerName: 'محمود عبد الرحمن', workerPhoto: 'https://i.pravatar.cc/40?img=12', userId: 'other', service: 'إصلاح أعطال', status: 'completed', date: '2025-01-15', time: '11:00', address: 'شارع الياسمين', city: 'حي الملقا', price: 200, notes: '', createdAt: '2025-01-14' },
  { id: 'b15', workerId: 'w6', workerName: 'سلطان خالد الغامدي', workerPhoto: 'https://i.pravatar.cc/40?img=57', userId: 'other', service: 'تنظيف بعد تشطيب', status: 'pending', date: '2025-02-10', time: '09:00', address: 'حي العزيزية، شارع الأمير عبدالعزيز', city: 'حي الروضة', price: 1500, notes: '', createdAt: '2025-01-24' },
]

import { cache } from 'react'

export interface WorkerService {
  name: string
  price: number
}

export interface TimeSlot {
  time: string
  available: boolean
}

export interface AvailabilityDay {
  date: string
  slots: TimeSlot[]
}

export interface Worker {
  id: string
  name: string
  photo: string
  specialty: string
  categoryId: string
  rating: number
  reviewsCount: number
  hourlyRate: number
  city: string
  governorate: string
  yearsExp: number
  bio: string
  services: WorkerService[]
  availability: AvailabilityDay[]
  isVerified: boolean
  completedJobs: number
  phone: string
  portfolio: string[]
}

const generateAvailability = (): AvailabilityDay[] => {
  const days: AvailabilityDay[] = []
  const today = new Date()
  for (let i = 0; i < 14; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    const dateStr = date.toISOString().split('T')[0]
    const dayOfWeek = date.getDay()
    if (dayOfWeek === 5) continue // Friday off
    days.push({
      date: dateStr,
      slots: [
        { time: '09:00', available: Math.random() > 0.3 },
        { time: '11:00', available: Math.random() > 0.3 },
        { time: '13:00', available: Math.random() > 0.3 },
        { time: '15:00', available: Math.random() > 0.3 },
        { time: '17:00', available: Math.random() > 0.3 },
      ],
    })
  }
  return days
}

export const workers: Worker[] = [
  {
    id: 'w1',
    name: 'أحمد محمد السيد',
    photo: 'https://i.pravatar.cc/150?img=11',
    specialty: 'سباكة',
    categoryId: 'plumbing',
    rating: 4.8,
    reviewsCount: 124,
    hourlyRate: 150,
    city: 'حي النزهة',
    governorate: 'الرياض',
    yearsExp: 12,
    bio: 'سباك محترف مع خبرة 12 عامًا في جميع أعمال السباكة المنزلية والتجارية. متخصص في إصلاح تسربات المياه وتركيب السخانات والصرف الصحي.',
    services: [
      { name: 'إصلاح تسريب مياه', price: 200 },
      { name: 'تركيب سخان', price: 350 },
      { name: 'صيانة دورية', price: 150 },
      { name: 'تركيب صرف صحي', price: 500 },
    ],
    availability: generateAvailability(),
    isVerified: true,
    completedJobs: 387,
    phone: '0501234567',
    portfolio: ['https://picsum.photos/seed/p1/400/300', 'https://picsum.photos/seed/p2/400/300'],
  },
  {
    id: 'w2',
    name: 'محمود عبد الرحمن',
    photo: 'https://i.pravatar.cc/150?img=12',
    specialty: 'كهرباء',
    categoryId: 'electrical',
    rating: 4.9,
    reviewsCount: 208,
    hourlyRate: 180,
    city: 'حي الملقا',
    governorate: 'الرياض',
    yearsExp: 15,
    bio: 'كهربائي معتمد متخصص في الأعمال الكهربائية السكنية والتجارية. حاصل على شهادات فنية معتمدة في السلامة الكهربائية.',
    services: [
      { name: 'تركيب أسلاك كهربائية', price: 300 },
      { name: 'إصلاح أعطال كهربائية', price: 200 },
      { name: 'تركيب لوحة توزيع', price: 600 },
      { name: 'تركيب إضاءة LED', price: 250 },
    ],
    availability: generateAvailability(),
    isVerified: true,
    completedJobs: 521,
    phone: '0511234567',
    portfolio: ['https://picsum.photos/seed/p3/400/300', 'https://picsum.photos/seed/p4/400/300'],
  },
  {
    id: 'w3',
    name: 'كريم حسن علي',
    photo: 'https://i.pravatar.cc/150?img=13',
    specialty: 'دهانات',
    categoryId: 'painting',
    rating: 4.7,
    reviewsCount: 89,
    hourlyRate: 120,
    city: 'حي الزهراء',
    governorate: 'جدة',
    yearsExp: 8,
    bio: 'رسام محترف متخصص في الدهانات الداخلية والخارجية. أستخدم أفضل أنواع الدهانات المستوردة وأضمن جودة العمل.',
    services: [
      { name: 'دهان غرفة كاملة', price: 800 },
      { name: 'دهان شقة', price: 3000 },
      { name: 'دهان سطح خارجي', price: 500 },
      { name: 'ديكور جبس', price: 1200 },
    ],
    availability: generateAvailability(),
    isVerified: true,
    completedJobs: 156,
    phone: '0521234567',
    portfolio: ['https://picsum.photos/seed/p5/400/300', 'https://picsum.photos/seed/p6/400/300'],
  },
  {
    id: 'w4',
    name: 'طارق إبراهيم مصطفى',
    photo: 'https://i.pravatar.cc/150?img=14',
    specialty: 'تكييف',
    categoryId: 'ac',
    rating: 4.6,
    reviewsCount: 167,
    hourlyRate: 200,
    city: 'حي العليا',
    governorate: 'الرياض',
    yearsExp: 10,
    bio: 'فني تكييف معتمد من شركات كاريير وتوشيبا. أقدم خدمات تركيب وصيانة جميع أنواع التكييف المركزي والسبليت.',
    services: [
      { name: 'تركيب تكييف', price: 500 },
      { name: 'صيانة وتنظيف', price: 250 },
      { name: 'شحن فريون', price: 300 },
      { name: 'تكييف مركزي', price: 2000 },
    ],
    availability: generateAvailability(),
    isVerified: true,
    completedJobs: 298,
    phone: '0531234567',
    portfolio: ['https://picsum.photos/seed/p7/400/300', 'https://picsum.photos/seed/p8/400/300'],
  },
  {
    id: 'w6',
    name: 'سلطان خالد الغامدي',
    photo: 'https://i.pravatar.cc/150?img=57',
    specialty: 'تنظيف',
    categoryId: 'cleaning',
    rating: 4.9,
    reviewsCount: 312,
    hourlyRate: 80,
    city: 'حي الروضة',
    governorate: 'جدة',
    yearsExp: 6,
    bio: 'متخصص في تنظيف المنازل والشقق بأحدث الطرق والمعدات. أستخدم منظفات صديقة للبيئة وآمنة للأطفال والحيوانات الأليفة.',
    services: [
      { name: 'تنظيف شقة', price: 400 },
      { name: 'تنظيف فلا', price: 1200 },
      { name: 'تنظيف بعد تشطيب', price: 1500 },
      { name: 'تنظيف سجاد', price: 200 },
    ],
    availability: generateAvailability(),
    isVerified: true,
    completedJobs: 678,
    phone: '0551234567',
    portfolio: ['https://picsum.photos/seed/p11/400/300', 'https://picsum.photos/seed/p12/400/300'],
  },
  {
    id: 'w7',
    name: 'حسام الدين نور',
    photo: 'https://i.pravatar.cc/150?img=17',
    specialty: 'نقل أثاث',
    categoryId: 'moving',
    rating: 4.4,
    reviewsCount: 95,
    hourlyRate: 250,
    city: 'حي الفيصلية',
    governorate: 'الرياض',
    yearsExp: 7,
    bio: 'شركة نقل أثاث محترفة مع فريق متدرب على تغليف وحمل الأثاث بأمان. لدينا سيارات مجهزة بالكامل.',
    services: [
      { name: 'نقل شقة صغيرة', price: 800 },
      { name: 'نقل شقة كبيرة', price: 1500 },
      { name: 'نقل مع تغليف', price: 2000 },
      { name: 'تخزين أثاث', price: 500 },
    ],
    availability: generateAvailability(),
    isVerified: true,
    completedJobs: 143,
    phone: '0561234567',
    portfolio: ['https://picsum.photos/seed/p13/400/300', 'https://picsum.photos/seed/p14/400/300'],
  },
  {
    id: 'w8',
    name: 'إبراهيم عبد الله الغني',
    photo: 'https://i.pravatar.cc/150?img=18',
    specialty: 'أرضيات',
    categoryId: 'flooring',
    rating: 4.7,
    reviewsCount: 54,
    hourlyRate: 200,
    city: 'الدمام',
    governorate: 'المنطقة الشرقية',
    yearsExp: 14,
    bio: 'متخصص في تركيب جميع أنواع الأرضيات: سيراميك، رخام، باركيه، بورسلان. أعمال دقيقة وتشطيب احترافي.',
    services: [
      { name: 'تركيب سيراميك', price: 150 },
      { name: 'تركيب باركيه', price: 200 },
      { name: 'تركيب رخام', price: 300 },
      { name: 'إصلاح أرضيات', price: 100 },
    ],
    availability: generateAvailability(),
    isVerified: true,
    completedJobs: 89,
    phone: '0571234567',
    portfolio: ['https://picsum.photos/seed/p15/400/300', 'https://picsum.photos/seed/p16/400/300'],
  },
  {
    id: 'w9',
    name: 'سعيد محمود الحسيني',
    photo: 'https://i.pravatar.cc/150?img=68',
    specialty: 'غاز',
    categoryId: 'gas',
    rating: 4.8,
    reviewsCount: 138,
    hourlyRate: 180,
    city: 'حي الصفا',
    governorate: 'جدة',
    yearsExp: 11,
    bio: 'فني غاز مرخص ومعتمد. أتعامل مع تركيب وصيانة أفران الغاز وخطوط الغاز الطبيعي بأعلى معايير السلامة.',
    services: [
      { name: 'تركيب بوتاجاز', price: 200 },
      { name: 'صيانة فرن', price: 300 },
      { name: 'تمديد خط غاز', price: 800 },
      { name: 'كشف تسريب', price: 150 },
    ],
    availability: generateAvailability(),
    isVerified: true,
    completedJobs: 267,
    phone: '0581234567',
    portfolio: ['https://picsum.photos/seed/p17/400/300', 'https://picsum.photos/seed/p18/400/300'],
  },
  {
    id: 'w10',
    name: 'وليد ناصر الدين',
    photo: 'https://i.pravatar.cc/150?img=69',
    specialty: 'مكافحة حشرات',
    categoryId: 'pest',
    rating: 4.6,
    reviewsCount: 201,
    hourlyRate: 200,
    city: 'حي الورود',
    governorate: 'الرياض',
    yearsExp: 9,
    bio: 'شركة مكافحة حشرات معتمدة. نستخدم مبيدات آمنة معتمدة وصديقة للبيئة. نقدم ضمان شهر على جميع الخدمات.',
    services: [
      { name: 'رش شقة', price: 300 },
      { name: 'مكافحة النمل الأبيض', price: 800 },
      { name: 'مكافحة الفئران', price: 500 },
      { name: 'تعقيم وتطهير', price: 600 },
    ],
    availability: generateAvailability(),
    isVerified: true,
    completedJobs: 445,
    phone: '0591234567',
    portfolio: ['https://picsum.photos/seed/p19/400/300', 'https://picsum.photos/seed/p20/400/300'],
  },
  {
    id: 'w11',
    name: 'عبد الرحمن فاروق',
    photo: 'https://i.pravatar.cc/150?img=21',
    specialty: 'سباكة',
    categoryId: 'plumbing',
    rating: 4.3,
    reviewsCount: 67,
    hourlyRate: 130,
    city: 'المدينة المنورة',
    governorate: 'منطقة المدينة المنورة',
    yearsExp: 5,
    bio: 'سباك متخصص في أعمال السباكة الحديثة. أتعامل مع أفضل العلامات التجارية للأدوات الصحية.',
    services: [
      { name: 'إصلاح تسريب', price: 180 },
      { name: 'تركيب حمام', price: 1200 },
      { name: 'إصلاح خزان', price: 400 },
    ],
    availability: generateAvailability(),
    isVerified: false,
    completedJobs: 92,
    phone: '0501234568',
    portfolio: ['https://picsum.photos/seed/p21/400/300'],
  },
  {
    id: 'w12',
    name: 'فهد عبد الله الزهراني',
    photo: 'https://i.pravatar.cc/150?img=58',
    specialty: 'تنظيف',
    categoryId: 'cleaning',
    rating: 5.0,
    reviewsCount: 445,
    hourlyRate: 90,
    city: 'مكة المكرمة',
    governorate: 'منطقة مكة المكرمة',
    yearsExp: 8,
    bio: 'متخصص في التنظيف العميق والتعقيم. أعمل مع فريق مدرب على أعلى معايير النظافة والجودة.',
    services: [
      { name: 'تنظيف منزلي شامل', price: 600 },
      { name: 'تنظيف نوافذ', price: 150 },
      { name: 'تلميع رخام', price: 300 },
    ],
    availability: generateAvailability(),
    isVerified: true,
    completedJobs: 891,
    phone: '0511234568',
    portfolio: ['https://picsum.photos/seed/p22/400/300', 'https://picsum.photos/seed/p23/400/300'],
  },
  {
    id: 'w15',
    name: 'نايف سعد العتيبي',
    photo: 'https://i.pravatar.cc/150?img=60',
    specialty: 'تنظيف',
    categoryId: 'cleaning',
    rating: 4.7,
    reviewsCount: 234,
    hourlyRate: 85,
    city: 'أبها',
    governorate: 'منطقة عسير',
    yearsExp: 4,
    bio: 'تنظيف احترافي للمنازل والمكاتب. أستخدم أجهزة بخار حديثة للتنظيف العميق والتعقيم.',
    services: [
      { name: 'تنظيف بالبخار', price: 500 },
      { name: 'تنظيف مكتب', price: 350 },
      { name: 'غسيل مفروشات', price: 200 },
    ],
    availability: generateAvailability(),
    isVerified: true,
    completedJobs: 423,
    phone: '0541234568',
    portfolio: ['https://picsum.photos/seed/p27/400/300'],
  },
  {
    id: 'w16',
    name: 'أسامة جمال الوكيل',
    photo: 'https://i.pravatar.cc/150?img=26',
    specialty: 'تكييف',
    categoryId: 'ac',
    rating: 4.4,
    reviewsCount: 87,
    hourlyRate: 190,
    city: 'تبوك',
    governorate: 'منطقة تبوك',
    yearsExp: 7,
    bio: 'فني تكييف معتمد. أعمل على جميع أنواع التكييف وأقدم ضمان على قطع الغيار.',
    services: [
      { name: 'تركيب سبليت', price: 450 },
      { name: 'صيانة شاملة', price: 280 },
      { name: 'شحن فريون', price: 320 },
    ],
    availability: generateAvailability(),
    isVerified: false,
    completedJobs: 134,
    phone: '0551234568',
    portfolio: ['https://picsum.photos/seed/p28/400/300'],
  },
  {
    id: 'w17',
    name: 'رامي عصام الجوهري',
    photo: 'https://i.pravatar.cc/150?img=70',
    specialty: 'نجارة',
    categoryId: 'carpentry',
    rating: 4.6,
    reviewsCount: 63,
    hourlyRate: 175,
    city: 'بريدة',
    governorate: 'منطقة القصيم',
    yearsExp: 12,
    bio: 'نجار متخصص في المطابخ والخزائن المودرن. أستخدم أفضل أنواع الخشب والأكريليك.',
    services: [
      { name: 'تصنيع مطبخ', price: 6000 },
      { name: 'خزانة ملابس', price: 3500 },
      { name: 'إصلاح أثاث', price: 250 },
    ],
    availability: generateAvailability(),
    isVerified: true,
    completedJobs: 98,
    phone: '0561234568',
    portfolio: ['https://picsum.photos/seed/p29/400/300', 'https://picsum.photos/seed/p30/400/300'],
  },
  {
    id: 'w19',
    name: 'علاء الدين حمزة',
    photo: 'https://i.pravatar.cc/150?img=71',
    specialty: 'أرضيات',
    categoryId: 'flooring',
    rating: 4.9,
    reviewsCount: 92,
    hourlyRate: 220,
    city: 'ينبع',
    governorate: 'منطقة المدينة المنورة',
    yearsExp: 18,
    bio: 'خبير أرضيات بخبرة 18 عامًا. متخصص في تركيب الرخام والجرانيت والباركيه الطبيعي.',
    services: [
      { name: 'تركيب رخام', price: 350 },
      { name: 'جلي وتلميع', price: 200 },
      { name: 'تركيب باركيه', price: 250 },
    ],
    availability: generateAvailability(),
    isVerified: true,
    completedJobs: 234,
    phone: '0581234568',
    portfolio: ['https://picsum.photos/seed/p32/400/300', 'https://picsum.photos/seed/p33/400/300'],
  },
]

export const getWorkerById = cache((id: string) => workers.find(w => w.id === id) ?? null)

export const getWorkersByCategory = cache((categoryId: string) =>
  workers.filter(w => w.categoryId === categoryId)
)

export interface Review {
  id: string
  workerId: string
  userId: string
  userName: string
  userAvatar: string
  rating: number
  comment: string
  date: string
}

export const reviews: Review[] = [
  { id: 'r1', workerId: 'w1', userId: 'u1', userName: 'محمد علي', userAvatar: 'https://i.pravatar.cc/40?img=31', rating: 5, comment: 'عمل ممتاز جدًا، أحمد محترف ونظيف في شغله. حل مشكلة التسريب في وقت قصير وبسعر معقول. أنصح به بشدة.', date: '2025-01-15' },
  { id: 'r2', workerId: 'w1', userId: 'u2', userName: 'سارة محمود', userAvatar: 'https://i.pravatar.cc/40?img=32', rating: 4, comment: 'خدمة جيدة جدًا، تأخر قليلًا في الموعد لكن العمل كان احترافيًا ومضمونًا.', date: '2025-01-10' },
  { id: 'r3', workerId: 'w1', userId: 'u3', userName: 'أيمن كمال', userAvatar: 'https://i.pravatar.cc/40?img=33', rating: 5, comment: 'ممتاز! حل المشكلة من أول مرة ومعه الأدوات الكاملة. سيتم التعامل معه مستقبلًا بالتأكيد.', date: '2024-12-28' },
  { id: 'r4', workerId: 'w2', userId: 'u4', userName: 'هاني رضوان', userAvatar: 'https://i.pravatar.cc/40?img=34', rating: 5, comment: 'محمود كهربائي من الطراز الأول. ركّب لي لوحة توزيع جديدة بمعايير السلامة الكاملة. شكرًا جزيلًا.', date: '2025-01-18' },
  { id: 'r5', workerId: 'w2', userId: 'u5', userName: 'دينا خالد', userAvatar: 'https://i.pravatar.cc/40?img=35', rating: 5, comment: 'محترف وأمين وسريع. أصلح مشكلة كانت عندي من سنة ما حلها أحد في ساعتين فقط.', date: '2025-01-05' },
  { id: 'r6', workerId: 'w2', userId: 'u6', userName: 'طارق منصور', userAvatar: 'https://i.pravatar.cc/40?img=36', rating: 4, comment: 'عمل جيد ونظيف. السعر مناسب للجودة المقدمة.', date: '2024-12-20' },
  { id: 'r7', workerId: 'w3', userId: 'u7', userName: 'نهى سامي', userAvatar: 'https://i.pravatar.cc/40?img=37', rating: 5, comment: 'كريم رسام رائع! الدهان خرج بشكل جميل جدًا والألوان متناسقة. الغرف كأنها أخذت حياة جديدة.', date: '2025-01-12' },
  { id: 'r8', workerId: 'w3', userId: 'u8', userName: 'محمود سيد', userAvatar: 'https://i.pravatar.cc/40?img=38', rating: 4, comment: 'دهان احترافي ونظيف. استغرق وقتًا أكثر من المتوقع لكن النتيجة كانت مبهرة.', date: '2024-12-15' },
  { id: 'r9', workerId: 'w4', userId: 'u9', userName: 'ريم حسن', userAvatar: 'https://i.pravatar.cc/40?img=39', rating: 5, comment: 'طارق فني ممتاز! ركّب التكييف بسرعة ودقة وشرح لي طريقة الاستخدام والصيانة. ممتاز جدًا.', date: '2025-01-20' },
  { id: 'r10', workerId: 'w4', userId: 'u10', userName: 'كريم أحمد', userAvatar: 'https://i.pravatar.cc/40?img=40', rating: 4, comment: 'صيانة جيدة لتكييف السبليت. نظّفه وشرح المشكلة وكيفية تفاديها مستقبلًا.', date: '2025-01-08' },
  { id: 'r12', workerId: 'w6', userId: 'u12', userName: 'أسماء رفعت', userAvatar: 'https://i.pravatar.cc/40?img=42', rating: 5, comment: 'سلطان ومعه الفريق أدّوا عملًا رائعًا. الشقة لمعت من جديد والنظافة كانت متكاملة من كل الجهات.', date: '2025-01-22' },
  { id: 'r13', workerId: 'w6', userId: 'u13', userName: 'عمر إبراهيم', userAvatar: 'https://i.pravatar.cc/40?img=43', rating: 5, comment: 'تنظيف احترافي بكل ما تعنيه الكلمة. استخدم مواد صديقة للبيئة وآمنة للأطفال. ممتاز.', date: '2025-01-16' },
  { id: 'r14', workerId: 'w7', userId: 'u14', userName: 'إسلام وفائي', userAvatar: 'https://i.pravatar.cc/40?img=44', rating: 4, comment: 'خدمة نقل احترافية. الأثاث وصل سليمًا ومن غير أي خدش. الفريق كان محترمًا ومنظمًا.', date: '2025-01-19' },
  { id: 'r15', workerId: 'w8', userId: 'u15', userName: 'سلوى بدر', userAvatar: 'https://i.pravatar.cc/40?img=45', rating: 5, comment: 'إبراهيم ركّب السيراميك بدقة متناهية. لا يوجد فرجة ولا كسر. شغل من الدرجة الأولى.', date: '2025-01-11' },
  { id: 'r16', workerId: 'w9', userId: 'u16', userName: 'أحمد النجار', userAvatar: 'https://i.pravatar.cc/40?img=46', rating: 5, comment: 'سعيد فني غاز محترف وملتزم بمعايير السلامة. أصلح لي تسريب غاز كان خطيرًا بسرعة واحتراف.', date: '2025-01-17' },
  { id: 'r17', workerId: 'w10', userId: 'u17', userName: 'مها عبد الله', userAvatar: 'https://i.pravatar.cc/40?img=47', rating: 4, comment: 'عمل ممتاز في مكافحة الحشرات. المبيد آمن والرائحة لطيفة. لم يظهر أي حشرة بعد الرش.', date: '2025-01-13' },
  { id: 'r18', workerId: 'w12', userId: 'u18', userName: 'منار صالح', userAvatar: 'https://i.pravatar.cc/40?img=48', rating: 5, comment: 'فهد وفريقه أدّوا عملًا استثنائيًا. البيت بقى زي الفل من بعد تنظيفهم. ممتاز ومنظم.', date: '2025-01-21' },
  { id: 'r20', workerId: 'w19', userId: 'u20', userName: 'نوران عادل', userAvatar: 'https://i.pravatar.cc/40?img=50', rating: 5, comment: 'علاء ركّب الرخام بدقة واحتراف. الشغل بيتكلم عن نفسه. شكرًا على الجودة العالية.', date: '2025-01-23' },
  { id: 'r21', workerId: 'w1', userId: 'u21', userName: 'رامي هلال', userAvatar: 'https://i.pravatar.cc/40?img=1', rating: 5, comment: 'أفضل سباك تعاملت معه. حل المشكلة بسرعة وأسعاره معقولة ومنطقية جدًا.', date: '2024-12-05' },
  { id: 'r22', workerId: 'w2', userId: 'u22', userName: 'شيماء رضا', userAvatar: 'https://i.pravatar.cc/40?img=2', rating: 5, comment: 'محمود خبير حقيقي في الكهرباء. ضمن عمله وعاد للمتابعة بعد يوم. خدمة مثالية.', date: '2024-11-28' },
  { id: 'r23', workerId: 'w3', userId: 'u23', userName: 'علي فؤاد', userAvatar: 'https://i.pravatar.cc/40?img=3', rating: 3, comment: 'الدهان كويس لكن التأخير في الموعد كان مزعج. الجودة مقبولة.', date: '2024-11-20' },
  { id: 'r24', workerId: 'w6', userId: 'u24', userName: 'هدير محمد', userAvatar: 'https://i.pravatar.cc/40?img=4', rating: 5, comment: 'مش هصدق كمية النظافة اللي عملوها. حرفيًا كل ركن في البيت اتنظف. مبسوط جدًا.', date: '2024-11-15' },
  { id: 'r25', workerId: 'w4', userId: 'u25', userName: 'ياسمين وهبة', userAvatar: 'https://i.pravatar.cc/40?img=5', rating: 4, comment: 'فني ممتاز وعارف شغله. ركّب التكييف في وقت قياسي ونظّف المكان بعد خلاص.', date: '2024-11-10' },
  { id: 'r26', workerId: 'w1', userId: 'u26', userName: 'كمال حمدان', userAvatar: 'https://i.pravatar.cc/40?img=6', rating: 4, comment: 'عمل جيد. السعر معقول والوقت مناسب. أنصح به.', date: '2024-11-01' },
  { id: 'r28', workerId: 'w9', userId: 'u28', userName: 'أكرم العبسي', userAvatar: 'https://i.pravatar.cc/40?img=8', rating: 5, comment: 'سعيد فني محترف وأمين. أصلح العطل بسرعة وأعطاني نصائح مفيدة.', date: '2024-10-15' },
  { id: 'r29', workerId: 'w10', userId: 'u29', userName: 'ناهد رمزي', userAvatar: 'https://i.pravatar.cc/40?img=9', rating: 4, comment: 'خدمة ممتازة لمكافحة الحشرات. الفريق محترف والمبيد فعّال.', date: '2024-10-08' },
  { id: 'r30', workerId: 'w12', userId: 'u30', userName: 'حسن الرافعي', userAvatar: 'https://i.pravatar.cc/40?img=10', rating: 5, comment: 'من أفضل خدمات التنظيف اللي جربتها. النتيجة فاقت التوقعات بكثير.', date: '2024-09-30' },
]

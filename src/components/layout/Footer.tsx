import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Globe, MessageCircle, Send } from 'lucide-react'

const services = [
  { label: 'سباكة', to: '/services?category=plumbing' },
  { label: 'كهرباء', to: '/services?category=electrical' },
  { label: 'دهانات', to: '/services?category=painting' },
  { label: 'تكييف', to: '/services?category=ac' },
  { label: 'تنظيف', to: '/services?category=cleaning' },
]

export function Footer() {
  return (
    <footer className="bg-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg font-heading">م</span>
              </div>
              <span className="font-heading font-bold text-white text-lg">منصة الصيانة</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              منصتك الأولى للعثور على أفضل فنيين الصيانة المنزلية في مصر. خدمة موثوقة وأسعار شفافة.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">الخدمات</h4>
            <ul className="space-y-2">
              {services.map(s => (
                <li key={s.to}>
                  <Link to={s.to} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">روابط مفيدة</h4>
            <ul className="space-y-2">
              {[
                { label: 'عن المنصة', to: '/' },
                { label: 'انضم كفني', to: '/register' },
                { label: 'الشروط والأحكام', to: '/' },
                { label: 'سياسة الخصوصية', to: '/' },
                { label: 'تواصل معنا', to: '/' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">تواصل معنا</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>19006</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>info@masana.com</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span>القاهرة، مصر</span>
              </li>
            </ul>
            <div className="flex items-center gap-3 mt-5">
              {[Globe, MessageCircle, Send].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} منصة الصيانة المنزلية. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  )
}

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Search } from 'lucide-react'
import { Button } from '../components/common/Button'

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <div className="text-8xl font-heading font-black text-primary/20 mb-4">٤٠٤</div>
        <h1 className="font-heading font-bold text-3xl text-dark mb-3">الصفحة غير موجودة</h1>
        <p className="text-gray-500 mb-8">
          عذرًا، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
        </p>
        <div className="flex gap-3 justify-center">
          <Link to="/">
            <Button className="gap-2">
              <Home className="w-4 h-4" />
              الرئيسية
            </Button>
          </Link>
          <Link to="/services">
            <Button variant="secondary" className="gap-2">
              <Search className="w-4 h-4" />
              تصفح الخدمات
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, Gift, Zap, Star, CheckCircle, Loader2, Dog } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface Product {
  id: string
  name: string
  description: string
  price: number
  icon: string
  category: string
}

const PRODUCTS: Product[] = [
  { id: '1', name: '咖啡券', description: '星巴克中杯券', price: 50, icon: '☕', category: 'voucher' },
  { id: '2', name: '电子书', description: '任意技术电子书一本', price: 80, icon: '📖', category: 'digital' },
  { id: '3', name: '会员月卡', description: '视频/音乐会员月卡', price: 100, icon: '🎬', category: 'voucher' },
  { id: '4', name: '在线课程', description: 'Udemy课程任选', price: 150, icon: '🎓', category: 'digital' },
  { id: '5', name: '游戏点卡', description: 'Steam/Epic点数', price: 60, icon: '🎮', category: 'digital' },
  { id: '6', name: '午餐券', description: '外卖平台代金券', price: 30, icon: '🍔', category: 'voucher' },
  { id: '7', name: '耳机会员', description: '音乐App年度会员', price: 120, icon: '🎧', category: 'digital' },
  { id: '8', name: '神秘福袋', description: '随机获取惊喜好物', price: 200, icon: '🎁', category: 'special' },
]

const CATEGORIES = [
  { id: 'all', name: '全部', icon: Gift },
  { id: 'voucher', name: '优惠券', icon: Zap },
  { id: 'digital', name: '数字商品', icon: Star },
]

export default function Mall() {
  const router = useRouter()
  const [points, setPoints] = useState(200)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [exchanging, setExchanging] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const filteredProducts = selectedCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory)

  const handleExchange = async (product: Product) => {
    if (points < product.price) return

    setExchanging(product.id)
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setPoints(prev => prev - product.price)
    localStorage.setItem('points', (points - product.price).toString())
    setExchanging(null)
    setSuccess(product.name)
    setTimeout(() => setSuccess(null), 3000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-white to-amber-50">
      <header className="bg-white/80 backdrop-blur-sm shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-amber-700 hover:text-amber-900 font-bold">
            <ChevronLeft className="w-5 h-5" />
            返回
          </Link>
          <span className="text-lg font-bold text-amber-900">积分商城 🛍️</span>
          <div className="w-14" />
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Points Balance */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="mb-6 p-6 rounded-3xl bg-white border-4 border-amber-200 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-600 text-sm font-bold">可用积分</p>
              <p className="text-5xl font-bold text-amber-900">{points}</p>
            </div>
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-300 to-orange-400 flex items-center justify-center text-4xl shadow-lg">
              ⭐
            </div>
          </div>
          <p className="text-amber-600 text-sm mt-4 font-bold">
            完成任务获得积分，积分可兑换各种好物 🦴
          </p>
        </motion.div>

        {/* Categories */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                selectedCategory === cat.id 
                  ? 'bg-amber-500 text-white shadow-lg' 
                  : 'bg-white text-amber-700 border-2 border-amber-200 hover:bg-amber-50'
              }`}
            >
              <cat.icon className="w-4 h-4" />
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-5 rounded-3xl bg-white border-3 border-amber-100 shadow-md hover:shadow-lg hover:border-amber-300 transition-all"
            >
              <div className="text-5xl mb-4 text-center">{product.icon}</div>
              <h3 className="font-bold text-amber-900 text-center">{product.name}</h3>
              <p className="text-amber-600 text-xs text-center mt-1">{product.description}</p>
              <button
                onClick={() => handleExchange(product)}
                disabled={exchanging === product.id || points < product.price}
                className={`w-full mt-4 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                  points >= product.price
                    ? 'bg-amber-500 text-white hover:bg-amber-600 shadow'
                    : 'bg-amber-100 text-amber-400 cursor-not-allowed'
                }`}
              >
                {exchanging === product.id ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    {product.price} 积分
                  </>
                )}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Success Toast */}
        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              className="fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-4 rounded-2xl bg-emerald-500 text-white font-bold shadow-xl flex items-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              兑换成功！{success} 已发放 🎉
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
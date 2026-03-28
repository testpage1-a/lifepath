'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, Gift, Zap, Star, CheckCircle, Loader2 } from 'lucide-react'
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
    <div className="min-h-screen bg-[#0a0a0f]">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-amber-600/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-violet-600/10 rounded-full blur-[80px]" />
      </div>

      <header className="relative z-10 bg-[#0a0a0f]/80 backdrop-blur-lg border-b border-white/5">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-white">
            <ChevronLeft className="w-5 h-5" />
            <span>返回</span>
          </Link>
          <span className="text-lg font-bold text-white">积分商城</span>
          <div className="w-14" />
        </div>
      </header>

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-6">
        {/* Points Balance */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="mb-6 p-6 rounded-3xl bg-gradient-to-br from-amber-500/20 via-orange-500/15 to-rose-500/20 border border-amber-500/20"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">可用积分</p>
              <p className="text-5xl font-bold text-white">{points}</p>
            </div>
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-4xl shadow-lg shadow-amber-500/25">
              ⭐
            </div>
          </div>
          <p className="text-slate-400 text-sm mt-4">
            完成任务获得积分，积分可兑换各种好物
          </p>
        </motion.div>

        {/* Categories */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
                selectedCategory === cat.id 
                  ? 'bg-violet-500 text-white shadow-lg shadow-violet-500/25' 
                  : 'bg-white/5 text-slate-400 hover:bg-white/10'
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
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-amber-500/30 transition-all"
            >
              <div className="text-5xl mb-4 text-center">{product.icon}</div>
              <h3 className="text-white font-semibold text-center">{product.name}</h3>
              <p className="text-slate-500 text-xs text-center mt-1">{product.description}</p>
              <button
                onClick={() => handleExchange(product)}
                disabled={exchanging === product.id || points < product.price}
                className={`w-full mt-4 py-2.5 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                  points >= product.price
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:shadow-lg hover:shadow-amber-500/25'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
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
              className="fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-medium shadow-xl flex items-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              兑换成功！{success} 已发放
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
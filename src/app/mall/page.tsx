'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, Gift, Zap, CheckCircle, Loader2, Search } from 'lucide-react'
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
  { id: '2', name: '电子书', description: '技术电子书一本', price: 80, icon: '📖', category: 'digital' },
  { id: '3', name: '会员月卡', description: '视频/音乐会员', price: 100, icon: '🎬', category: 'voucher' },
  { id: '4', name: '在线课程', description: 'Udemy课程任选', price: 150, icon: '🎓', category: 'digital' },
  { id: '5', name: '游戏点卡', description: 'Steam点数', price: 60, icon: '🎮', category: 'digital' },
  { id: '6', name: '午餐券', description: '外卖代金券', price: 30, icon: '🍔', category: 'voucher' },
  { id: '7', name: '耳机会员', description: '音乐App会员', price: 120, icon: '🎧', category: 'digital' },
  { id: '8', name: '神秘福袋', description: '随机惊喜好物', price: 200, icon: '🎁', category: 'special' },
]

const CATEGORIES = [
  { id: 'all', name: '全部' },
  { id: 'voucher', name: '优惠券' },
  { id: 'digital', name: '数字商品' },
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
    <div className="min-h-screen bg-[#0D0D0F]">
      <header className="border-b border-white/5 bg-[#0D0D0F]/80 backdrop-blur-xl sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm">
            <ChevronLeft className="w-4 h-4" />
            返回
          </Link>
          <span className="text-sm font-medium text-white">积分商城</span>
          <div className="w-14" />
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Points Balance */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="mb-6 p-5 rounded-xl bg-zinc-900 border border-zinc-800"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-zinc-500 text-xs">可用积分</p>
              <p className="text-4xl font-semibold text-white">{points}</p>
            </div>
          </div>
          <p className="text-zinc-600 text-xs mt-3">
            完成任务获得积分，积分可兑换好物
          </p>
        </motion.div>

        {/* Categories */}
        <div className="flex gap-2 mb-5 overflow-x-auto pb-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat.id 
                  ? 'bg-white text-black' 
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-3">
          {filteredProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors"
            >
              <div className="text-3xl mb-3 text-center">{product.icon}</div>
              <h3 className="text-sm font-medium text-white text-center">{product.name}</h3>
              <p className="text-zinc-600 text-xs text-center mt-0.5">{product.description}</p>
              <button
                onClick={() => handleExchange(product)}
                disabled={exchanging === product.id || points < product.price}
                className={`w-full mt-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1 ${
                  points >= product.price
                    ? 'bg-zinc-800 text-white hover:bg-zinc-700'
                    : 'bg-zinc-900 text-zinc-600 cursor-not-allowed'
                }`}
              >
                {exchanging === product.id ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <>
                    <Zap className="w-3.5 h-3.5" />
                    {product.price}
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
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 px-5 py-3 rounded-lg bg-emerald-600 text-white text-sm font-medium flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              兑换成功！{success}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
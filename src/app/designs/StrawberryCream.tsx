// ============================================
// 设计方案 10: 奶油草莓
// ============================================
// 特点: 草莓粉 + 奶油白、可爱、甜品感

'use client'
import { motion } from 'framer-motion'
import { Sparkles, Heart, Star } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-pink-50 to-white">
      <header className="px-6 py-5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center shadow-lg shadow-rose-200">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-rose-900">LifePath</span>
          </div>
          <button className="px-5 py-2.5 rounded-full bg-rose-500 text-white font-medium shadow-lg shadow-rose-200">开始使用</button>
        </div>
      </header>
      <section className="pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-center gap-2 mb-4">
              <Star className="w-6 h-6 text-rose-300" />
              <Star className="w-6 h-6 text-rose-300" />
              <Star className="w-6 h-6 text-rose-300" />
            </div>
            <h1 className="text-5xl font-bold text-rose-900 mb-4">规划清晰<br/><span className="text-rose-500">路径可见</span></h1>
            <p className="text-rose-700/70 mb-8">奶油草莓风，甜甜的 AI 助手</p>
            <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-400 to-pink-500 text-white font-semibold shadow-xl shadow-rose-200">立即开始</button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
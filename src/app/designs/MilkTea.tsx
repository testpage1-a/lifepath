// ============================================
// 设计方案 9: 奶茶色
// ============================================
// 特点: 奶茶色、咖啡店、温馨、柔和

'use client'
import { motion } from 'framer-motion'
import { Sparkles, Coffee, Cookie } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-100 via-orange-50 to-yellow-50">
      <header className="px-6 py-5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-lg">
              <Coffee className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-amber-900">LifePath</span>
          </div>
          <button className="px-5 py-2.5 rounded-full bg-amber-600 text-white font-medium shadow-lg">开始使用</button>
        </div>
      </header>
      <section className="pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-5xl font-bold text-amber-950 mb-4">规划清晰<br/><span className="text-amber-700">路径可见</span></h1>
            <p className="text-amber-800/70 mb-8">温馨奶茶风，治愈系 AI 助手</p>
            <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-yellow-500 to-amber-600 text-white font-semibold shadow-xl">立即开始</button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
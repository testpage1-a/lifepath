// ============================================
// 设计方案 6: 焦糖布丁风
// ============================================
// 特点: 焦糖色、温暖、甜品感、治愈

'use client'
import { motion } from 'framer-motion'
import { Sparkles, Cookie, Coffee, Candy } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      <header className="px-6 py-5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
              <Cookie className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-amber-900">LifePath</span>
          </div>
          <button className="px-5 py-2.5 rounded-full bg-amber-500 text-white font-medium shadow-lg">开始使用</button>
        </div>
      </header>
      <section className="pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-5xl font-bold text-amber-900 mb-4">规划清晰<br/><span className="text-amber-600">路径可见</span></h1>
            <p className="text-amber-700/70 mb-8">甜蜜温馨的 AI 规划助手</p>
            <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-white font-semibold shadow-xl">立即开始</button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
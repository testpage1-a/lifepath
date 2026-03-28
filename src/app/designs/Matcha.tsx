// ============================================
// 设计方案 7: 抹茶绿
// ============================================
// 特点: 抹茶色、日式、清新、文艺

'use client'
import { motion } from 'framer-motion'
import { Sparkles, Leaf, Coffee } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <header className="px-6 py-5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-green-900">LifePath</span>
          </div>
          <button className="px-5 py-2.5 rounded-full bg-green-500 text-white font-medium shadow-lg">开始使用</button>
        </div>
      </header>
      <section className="pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-5xl font-bold text-green-900 mb-4">规划清晰<br/><span className="text-green-600">路径可见</span></h1>
            <p className="text-green-700/70 mb-8">清新自然的 AI 规划助手</p>
            <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-green-400 to-emerald-500 text-white font-semibold shadow-xl">立即开始</button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
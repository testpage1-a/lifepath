// ============================================
// 设计方案: 方案4 - 蓝天白云风
// ============================================
// 特点: 天蓝色、白云、阳光、自由、清爽

'use client'
import { motion } from 'framer-motion'
import { Sparkles, Cloud, Sun, Bird } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 via-sky-100 to-white">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <Cloud className="absolute top-20 left-1/4 w-32 h-32 text-white opacity-80" />
        <Cloud className="absolute top-40 right-1/3 w-24 h-24 text-white opacity-60" />
        <Sun className="absolute top-10 right-20 w-20 h-20 text-yellow-300 opacity-90" />
      </div>
      <header className="relative z-10 px-6 py-5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-white shadow-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-sky-500" />
            </div>
            <span className="text-xl font-bold text-sky-900">LifePath</span>
          </div>
          <button className="px-5 py-2.5 rounded-full bg-white text-sky-600 font-medium shadow-lg">开始使用</button>
        </div>
      </header>
      <section className="relative z-10 pt-28 pb-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-5xl font-bold text-white drop-shadow-lg mb-4">规划清晰<br/><span className="text-sky-100">路径可见</span></h1>
            <p className="text-sky-700 mb-8">让 AI 帮你规划美好人生</p>
            <button className="px-8 py-4 rounded-2xl bg-white text-sky-600 font-semibold shadow-xl">立即开始</button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
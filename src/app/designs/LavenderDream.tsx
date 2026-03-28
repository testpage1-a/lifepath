// ============================================
// 设计方案: 方案5 - 薰衣草紫
// ============================================
// 特点: 紫色系、浪漫、梦幻、高级感

'use client'
import { motion } from 'framer-motion'
import { Sparkles, Star, Moon, Cloud } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-fuchsia-50">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <Star className="absolute top-30 left-20 w-8 h-8 text-yellow-300 opacity-60 animate-pulse" />
        <Moon className="absolute top-40 right-30 w-12 h-12 text-violet-300 opacity-50" />
      </div>
      <header className="px-6 py-5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-200">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-violet-900">LifePath</span>
          </div>
          <button className="px-5 py-2.5 rounded-full bg-violet-500 text-white font-medium shadow-lg shadow-purple-200">开始探索</button>
        </div>
      </header>
      <section className="pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-5xl font-bold text-violet-900 mb-4">规划清晰<br/><span className="text-violet-600">路径可见</span></h1>
            <p className="text-violet-700/70 mb-8">紫色浪漫，AI 赋能</p>
            <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold shadow-xl shadow-purple-200">立即开始</button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
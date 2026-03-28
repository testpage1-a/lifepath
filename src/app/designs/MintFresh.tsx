// ============================================
// 设计方案 2: 薄荷清新风
// ============================================
// 特点: 薄荷绿 + 白色、清新、氧气感、清爽

'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, Rocket, Target, Zap, Award, Heart, Star, Cloud, Sun } from 'lucide-react'

export default function Landing() {
  const [email, setEmail] = useState('')

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-teal-50">
      {/* 装饰云朵 */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <Cloud className="absolute top-20 left-10 w-24 h-24 text-emerald-200 opacity-50" />
        <Sun className="absolute top-32 right-20 w-16 h-16 text-amber-300 opacity-60" />
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-200">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-emerald-800">LifePath</span>
          </div>
          <button className="px-5 py-2.5 rounded-full bg-emerald-500 text-white font-medium shadow-lg shadow-emerald-200 hover:bg-emerald-600 transition">
            开始使用
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 pt-20 pb-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm mb-8">
              <Sparkles className="w-4 h-4" />
              <span>AI 驱动的个性化人生规划助手</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-emerald-900 mb-4">
              规划清晰
              <br />
              <span className="text-emerald-600">路径可见</span>
            </h1>
            
            <p className="text-lg text-emerald-700/70 mb-8">
              通过 AI 深度理解你的性格、经历与目标
            </p>

            <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold shadow-xl shadow-emerald-200 hover:shadow-2xl transition flex items-center gap-2 mx-auto">
              立即开始 <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 py-16 px-6 bg-white/50">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { icon: Sparkles, title: 'AI 规划', color: 'from-violet-400 to-purple-500' },
              { icon: Target, title: '目标可视化', color: 'from-pink-400 to-rose-500' },
              { icon: Zap, title: '任务管理', color: 'from-amber-400 to-orange-500' },
              { icon: Award, title: '积分成就', color: 'from-emerald-400 to-teal-500' },
            ].map((feature, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="p-5 rounded-3xl bg-white shadow-lg border border-emerald-100">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-3 shadow-lg`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-emerald-900">{feature.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
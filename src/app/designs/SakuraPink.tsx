// ============================================
// 设计方案: 方案3 - 樱花粉嫩风
// ============================================
// 特点: 粉色系、樱花、浪漫、少女心

'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, Rocket, Heart, Star, Flower2 } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-rose-50">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <Flower2 className="absolute top-40 left-20 w-20 h-20 text-pink-300 opacity-40" />
        <Flower2 className="absolute bottom-40 right-20 w-16 h-16 text-rose-300 opacity-30" />
      </div>
      <header className="relative z-10 px-6 py-5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center shadow-lg shadow-pink-200">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-pink-800">LifePath</span>
          </div>
          <button className="px-5 py-2.5 rounded-full bg-pink-500 text-white font-medium shadow-lg shadow-pink-200">开始探索</button>
        </div>
      </header>
      <section className="relative z-10 pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100 text-pink-700 text-sm mb-8">
              <Sparkles className="w-4 h-4" />
              <span>AI 人生规划助手</span>
            </div>
            <h1 className="text-5xl font-bold text-pink-900 mb-4">规划清晰<br/><span className="text-pink-500">路径可见</span></h1>
            <p className="text-pink-700/70 mb-8">用 AI 开启你的精彩人生旅程</p>
            <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold shadow-xl shadow-pink-200">立即开始</button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
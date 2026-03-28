'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, ChevronRight, Check, Loader2, 
  Rocket, Target, Heart, Zap, Award, Star,
  ArrowRight, Play, TrendingUp, BookOpen, Plane, Wallet, GraduationCap,
  Dog, Bone, Cloud, Sun, Moon, TreePine
} from 'lucide-react'
import { useRouter } from 'next/navigation'

// Cartoon dog illustration as SVG
const CartoonDog = () => (
  <svg viewBox="0 0 200 200" className="w-48 h-48">
    {/* Body */}
    <ellipse cx="100" cy="140" rx="60" ry="45" fill="#F5E6D3" />
    {/* Head */}
    <circle cx="100" cy="80" r="50" fill="#F5E6D3" />
    {/* Ears */}
    <ellipse cx="55" cy="50" rx="20" ry="30" fill="#E8D4BE" />
    <ellipse cx="145" cy="50" rx="20" ry="30" fill="#E8D4BE" />
    {/* Eyes */}
    <circle cx="80" cy="75" r="8" fill="#3D2314" />
    <circle cx="120" cy="75" r="8" fill="#3D2314" />
    <circle cx="82" cy="73" r="3" fill="white" />
    <circle cx="122" cy="73" r="3" fill="white" />
    {/* Nose */}
    <ellipse cx="100" cy="90" rx="12" ry="8" fill="#3D2314" />
    {/* Mouth */}
    <path d="M 90 100 Q 100 110 110 100" stroke="#3D2314" strokeWidth="3" fill="none" />
    {/* Tongue */}
    <ellipse cx="100" cy="108" rx="8" ry="10" fill="#FF9999" />
    {/* Blush */}
    <ellipse cx="60" cy="90" rx="10" ry="6" fill="#FFB6C1" opacity="0.6" />
    <ellipse cx="140" cy="90" rx="10" ry="6" fill="#FFB6C1" opacity="0.6" />
  </svg>
)

const features = [
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: 'AI 智能规划',
    desc: '深度理解你的性格、经历与 aspirations，生成个性化人生规划方案',
    color: 'from-violet-400 to-purple-500',
    dog: '✨'
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: '目标可视化',
    desc: '规划方案一目了然，进度清晰可见，多种视图自由切换',
    color: 'from-pink-400 to-rose-500',
    dog: '🎯'
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: '任务可执行',
    desc: '目标拆解为可落地的任务，配套提醒与进度追踪',
    color: 'from-amber-400 to-orange-500',
    dog: '⚡'
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: '积分激励',
    desc: '完成任务获得积分，解锁成就，等级成长可视化',
    color: 'from-emerald-400 to-teal-500',
    dog: '🏆'
  }
]

const planTypes = [
  { id: 'career', name: '职业规划', icon: TrendingUp, desc: '职业发展、技能提升', color: 'from-blue-400 to-indigo-500', emoji: '💼' },
  { id: 'learning', name: '学习规划', icon: BookOpen, desc: '知识体系、学习路径', color: 'from-violet-400 to-purple-500', emoji: '📚' },
  { id: 'travel', name: '旅行规划', icon: Plane, desc: '目的地、行程安排', color: 'from-teal-400 to-cyan-500', emoji: '✈️' },
  { id: 'financial', name: '理财规划', icon: Wallet, desc: '储蓄、投资、预算', color: 'from-emerald-400 to-green-500', emoji: '💰' },
  { id: 'life', name: '人生规划', icon: Heart, desc: '生活平衡、健康管理', color: 'from-pink-400 to-rose-500', emoji: '❤️' },
  { id: 'growth', name: '自我成长', icon: GraduationCap, desc: '习惯养成、兴趣培养', color: 'from-amber-400 to-orange-500', emoji: '🌱' },
]

const steps = [
  { num: '01', title: 'AI 对话采集', desc: '通过对话引导，逐步采集你的信息', dog: '🐕' },
  { num: '02', title: '生成规划方案', desc: 'AI 分析并生成个性化规划', dog: '🤖' },
  { num: '03', title: '执行与追踪', desc: '拆解任务，每日打卡，进度可视化', dog: '📋' },
  { num: '04', title: '积分与成就', desc: '完成目标获得积分，解锁成就', dog: '🎉' }
]

export default function Landing() {
  const router = useRouter()
  const [showLogin, setShowLogin] = useState(false)
  const [showPlanTypes, setShowPlanTypes] = useState(false)
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)

  const handleStart = () => {
    setLoading(true)
    const sessionId = crypto.randomUUID()
    localStorage.setItem('sessionId', sessionId)
    localStorage.setItem('userEmail', email || 'demo@example.com')
    localStorage.setItem('points', '200')
    setTimeout(() => {
      router.push('/dashboard')
    }, 500)
  }

  const handleSelectPlanType = (type: string) => {
    localStorage.setItem('selectedPlanType', type)
    handleStart()
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-white to-amber-50 overflow-hidden">
      {/* Floating clouds */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div animate={{ x: [0, 100, 0] }} transition={{ duration: 20, repeat: Infinity }} className="absolute top-20 left-10 opacity-30">
          <Cloud className="w-24 h-24 text-white" fill="white" />
        </motion.div>
        <motion.div animate={{ x: [0, -50, 0] }} transition={{ duration: 15, repeat: Infinity }} className="absolute top-40 right-20 opacity-20">
          <Cloud className="w-16 h-16 text-white" fill="white" />
        </motion.div>
        <motion.div animate={{ x: [0, 30, 0] }} transition={{ duration: 18, repeat: Infinity }} className="absolute bottom-40 left-1/4 opacity-25">
          <Cloud className="w-20 h-20 text-white" fill="white" />
        </motion.div>
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-14 h-14 rounded-3xl bg-gradient-to-br from-amber-300 via-orange-300 to-rose-300 flex items-center justify-center shadow-lg">
              <Dog className="w-8 h-8 text-white" />
            </div>
            <span className="text-2xl font-bold text-amber-900">LifePath</span>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => setShowPlanTypes(true)}
            className="px-6 py-3 rounded-2xl bg-amber-500 text-white font-bold hover:bg-amber-600 transition-all hover:scale-105 shadow-lg shadow-amber-200"
          >
            开始探索 🐕
          </motion.button>
        </div>
      </header>

      {/* Hero with cartoon dog */}
      <section className="relative z-10 pt-10 pb-20 px-6">
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm mb-6">
              <Sparkles className="w-4 h-4" />
              <span>AI 驱动的个性化人生规划助手</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-amber-900 mb-4 leading-tight">
              规划清晰
              <br />
              <span className="text-amber-600">路径可见</span>
            </h1>
            
            <p className="text-lg text-amber-700/70 mb-8 max-w-md mx-auto lg:mx-0">
              通过 AI 深度理解你的性格、经历与目标，生成并可视化展示多元化的人生规划方案
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <motion.button 
                whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowPlanTypes(true)}
                className="px-8 py-4 rounded-2xl bg-amber-500 text-white font-bold text-lg shadow-xl shadow-amber-300 hover:shadow-2xl hover:bg-amber-600 transition-all flex items-center gap-2"
              >
                立即开始 <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-2xl bg-white text-amber-700 font-bold text-lg shadow-lg border-2 border-amber-200 hover:bg-amber-50 transition-all"
              >
                观看演示 🎬
              </motion.button>
            </div>
          </motion.div>

          {/* Cartoon Dog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <CartoonDog />
            </motion.div>
            {/* Floating bones */}
            <motion.div 
              animate={{ rotate: [0, 10, -10, 0], y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-4 -right-4 text-3xl"
            >
              🦴
            </motion.div>
            <motion.div 
              animate={{ rotate: [0, -10, 10, 0], y: [0, 5, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              className="absolute bottom-4 -left-6 text-2xl"
            >
              ⭐
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Plan Types */}
      <section className="relative z-10 py-16 px-6 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-3">六大规划类型 🗂️</h2>
            <p className="text-amber-700/70 text-lg">满足你的人生全方位需求</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {planTypes.map((type, i) => (
              <motion.div
                key={type.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="p-6 rounded-3xl bg-white border-3 border-amber-100 shadow-lg hover:shadow-xl hover:border-amber-300 transition-all cursor-pointer group"
                onClick={() => handleSelectPlanType(type.id)}
              >
                <div className="text-5xl mb-4 text-center">{type.emoji}</div>
                <h3 className="text-xl font-bold text-amber-900 mb-1 text-center">{type.name}</h3>
                <p className="text-amber-600/70 text-sm text-center">{type.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-3">核心功能 ✨</h2>
            <p className="text-amber-700/70 text-lg">从规划到执行，一站式解决方案</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="p-6 rounded-3xl bg-white border-3 border-amber-100 shadow-md hover:shadow-xl hover:border-amber-300 transition-all text-center"
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-amber-900 mb-2">{feature.title}</h3>
                <p className="text-amber-600/70 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 py-20 px-6 bg-amber-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-3">使用流程 🚀</h2>
            <p className="text-amber-700/70 text-lg">四步轻松开始你的规划之旅</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="text-5xl mb-4">{step.dog}</div>
                <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center text-2xl font-bold text-white shadow-lg">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-amber-900 mb-1">{step.title}</h3>
                <p className="text-amber-600/70 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-12 rounded-[3rem] bg-gradient-to-br from-amber-100 via-white to-rose-100 border-4 border-amber-200 shadow-xl"
          >
            <div className="text-6xl mb-4">🐕</div>
            <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-3">
              准备好开始了吗？
            </h2>
            <p className="text-amber-700 text-lg mb-6">
              让我们一起规划清晰的人生路径
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowPlanTypes(true)}
              className="px-10 py-4 rounded-2xl bg-amber-500 text-white font-bold text-lg shadow-xl shadow-amber-300 hover:shadow-2xl hover:bg-amber-600 transition-all"
            >
              立即开始使用 🎉
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-6 px-6 bg-amber-100">
        <div className="max-w-6xl mx-auto text-center text-amber-600">
          <p>© 2026 LifePath — AI 为你指路，每一步都算数 🐕</p>
        </div>
      </footer>

      {/* Plan Type Modal */}
      <AnimatePresence>
        {showPlanTypes && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-900/30 backdrop-blur-sm"
            onClick={() => setShowPlanTypes(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-2xl p-8 rounded-3xl bg-white shadow-2xl border-4 border-amber-200"
              onClick={e => e.stopPropagation()}
            >
              <div className="text-center mb-6">
                <div className="text-5xl mb-2">🐕</div>
                <h2 className="text-2xl font-bold text-amber-900">选择你想规划的领域</h2>
                <p className="text-amber-600">选择一个开始生成你的专属规划</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {planTypes.map(type => (
                  <motion.button
                    key={type.id}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleSelectPlanType(type.id)}
                    className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-100 hover:border-amber-300 hover:bg-amber-100 transition-all text-center"
                  >
                    <div className="text-4xl mb-2">{type.emoji}</div>
                    <h3 className="font-bold text-amber-900">{type.name}</h3>
                    <p className="text-amber-600 text-xs">{type.desc}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
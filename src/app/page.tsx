'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, ArrowRight, Check, Loader2, 
  Rocket, Target, Zap, Award, Menu,
  TrendingUp, BookOpen, Plane, Wallet, GraduationCap,
  Play, Star, ArrowUpRight, Users, Zap as Lightning
} from 'lucide-react'
import { useRouter } from 'next/navigation'

const features = [
  {
    icon: <Sparkles className="w-5 h-5" />,
    title: 'AI 智能规划',
    desc: '深度理解你的性格、经历与目标，生成个性化人生规划方案',
  },
  {
    icon: <Target className="w-5 h-5" />,
    title: '目标可视化',
    desc: '规划方案一目了然，进度清晰可见，多种视图自由切换',
  },
  {
    icon: <Lightning className="w-5 h-5" />,
    title: '任务可执行',
    desc: '目标拆解为可落地的任务，配套提醒与进度追踪',
  },
  {
    icon: <Award className="w-5 h-5" />,
    title: '积分激励',
    desc: '完成任务获得积分，解锁成就，等级成长可视化',
  }
]

const planTypes = [
  { id: 'career', name: '职业规划', icon: TrendingUp, desc: '职业发展、技能提升' },
  { id: 'learning', name: '学习规划', icon: BookOpen, desc: '知识体系、学习路径' },
  { id: 'travel', name: '旅行规划', icon: Plane, desc: '目的地、行程安排' },
  { id: 'financial', name: '理财规划', icon: Wallet, desc: '储蓄、投资、预算' },
  { id: 'growth', name: '自我成长', icon: GraduationCap, desc: '习惯养成、兴趣培养' },
]

export default function Landing() {
  const router = useRouter()
  const [showPlanTypes, setShowPlanTypes] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleStart = () => {
    setLoading(true)
    const sessionId = crypto.randomUUID()
    localStorage.setItem('sessionId', sessionId)
    localStorage.setItem('userEmail', 'demo@example.com')
    localStorage.setItem('points', '200')
    setTimeout(() => router.push('/dashboard'), 600)
  }

  const handleSelectPlanType = (type: string) => {
    localStorage.setItem('selectedPlanType', type)
    handleStart()
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Subtle grid pattern */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      {/* Gradient orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-gradient-radial from-indigo-950/40 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-gradient-radial from-purple-950/30 via-transparent to-transparent rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Rocket className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-medium text-white">LifePath</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm text-zinc-500 hover:text-white transition-colors">功能</a>
            <a href="#plans" className="text-sm text-zinc-500 hover:text-white transition-colors">规划</a>
            <a href="#pricing" className="text-sm text-zinc-500 hover:text-white transition-colors">定价</a>
          </nav>

          <button
            onClick={() => setShowPlanTypes(true)}
            className="px-4 py-2 rounded-lg bg-white text-black text-sm font-medium hover:bg-zinc-200 transition-colors"
          >
            开始使用
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-medium mb-8">
              <Sparkles className="w-3 h-3" />
              <span>AI 驱动的个性化人生规划助手</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-semibold text-white mb-6 leading-tight">
              规划清晰
              <br />
              <span className="text-zinc-500">路径可见</span>
            </h1>
            
            <p className="text-base text-zinc-400 mb-10 max-w-lg mx-auto leading-relaxed">
              通过 AI 深度理解你的性格、经历与目标，生成并可视化展示多元化的人生规划方案
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button 
                onClick={() => setShowPlanTypes(true)}
                className="px-6 py-3 rounded-lg bg-white text-black font-medium text-sm hover:bg-zinc-200 transition-colors flex items-center gap-2"
              >
                立即开始
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="px-6 py-3 rounded-lg border border-zinc-800 text-zinc-300 font-medium text-sm hover:bg-zinc-900 transition-colors flex items-center gap-2">
                <Play className="w-4 h-4" />
                观看演示
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 py-20 px-6 border-y border-zinc-900">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold text-white mb-2">核心功能</h2>
            <p className="text-zinc-500">从规划到执行，一站式解决方案</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-300 mb-3">
                  {feature.icon}
                </div>
                <h3 className="text-sm font-medium text-white mb-1">{feature.title}</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Plan Types */}
      <section id="plans" className="relative z-10 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold text-white mb-2">规划类型</h2>
            <p className="text-zinc-500">满足你的人生全方位需求</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {planTypes.map((type, i) => (
              <motion.button
                key={type.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => handleSelectPlanType(type.id)}
                className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-600 hover:bg-zinc-800 transition-all text-left group"
              >
                <type.icon className="w-5 h-5 text-zinc-400 group-hover:text-white mb-2 transition-colors" />
                <h3 className="text-sm font-medium text-white">{type.name}</h3>
                <p className="text-xs text-zinc-500">{type.desc}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-10 rounded-2xl bg-gradient-to-b from-zinc-900 to-black border border-zinc-800"
          >
            <h2 className="text-2xl font-semibold text-white mb-2">
              准备好开始了吗？
            </h2>
            <p className="text-zinc-500 mb-6">
              让我们一起规划清晰的人生路径
            </p>
            <button 
              onClick={() => setShowPlanTypes(true)}
              className="px-6 py-2.5 rounded-lg bg-white text-black font-medium text-sm hover:bg-zinc-200 transition-colors"
            >
              立即开始使用
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-6 px-6 border-t border-zinc-900">
        <div className="max-w-5xl mx-auto text-center text-zinc-600 text-xs">
          <p>© 2026 LifePath</p>
        </div>
      </footer>

      {/* Modal */}
      <AnimatePresence>
        {showPlanTypes && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
            onClick={() => setShowPlanTypes(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md p-5 rounded-xl bg-zinc-900 border border-zinc-800"
              onClick={e => e.stopPropagation()}
            >
              <h2 className="text-lg font-medium text-white mb-1">选择规划类型</h2>
              <p className="text-zinc-500 text-sm mb-4">选择一个开始生成你的专属规划</p>
              
              <div className="grid grid-cols-2 gap-2">
                {planTypes.map(type => (
                  <button
                    key={type.id}
                    onClick={() => handleSelectPlanType(type.id)}
                    className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-zinc-600 transition-all text-left"
                  >
                    <type.icon className="w-4 h-4 text-zinc-400 mb-1.5" />
                    <h3 className="text-sm text-white font-medium">{type.name}</h3>
                    <p className="text-xs text-zinc-500">{type.desc}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
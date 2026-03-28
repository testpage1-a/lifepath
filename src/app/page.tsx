'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, ChevronRight, Check, Loader2, 
  Rocket, Target, Heart, Zap, Award, Star,
  ArrowRight, Play, TrendingUp, BookOpen, Plane, Wallet, GraduationCap
} from 'lucide-react'
import { useRouter } from 'next/navigation'

const features = [
  {
    icon: <Sparkles className="w-7 h-7" />,
    title: 'AI 智能规划',
    desc: '深度理解你的性格、经历与 aspirations，生成个性化人生规划方案',
    color: 'from-violet-500 to-purple-500'
  },
  {
    icon: <Target className="w-7 h-7" />,
    title: '目标可视化',
    desc: '规划方案一目了然，进度清晰可见，多种视图自由切换',
    color: 'from-pink-500 to-rose-500'
  },
  {
    icon: <Zap className="w-7 h-7" />,
    title: '任务可执行',
    desc: '目标拆解为可落地的任务，配套提醒与进度追踪',
    color: 'from-amber-500 to-orange-500'
  },
  {
    icon: <Award className="w-7 h-7" />,
    title: '积分激励',
    desc: '完成任务获得积分，解锁成就，等级成长可视化',
    color: 'from-emerald-500 to-teal-500'
  }
]

const planTypes = [
  { id: 'career', name: '职业规划', icon: TrendingUp, desc: '职业发展、技能提升', color: 'from-blue-500 to-indigo-500' },
  { id: 'learning', name: '学习规划', icon: BookOpen, desc: '知识体系、学习路径', color: 'from-violet-500 to-purple-500' },
  { id: 'travel', name: '旅行规划', icon: Plane, desc: '目的地、行程安排', color: 'from-teal-500 to-cyan-500' },
  { id: 'financial', name: '理财规划', icon: Wallet, desc: '储蓄、投资、预算', color: 'from-emerald-500 to-green-500' },
  { id: 'life', name: '人生规划', icon: Heart, desc: '生活平衡、健康管理', color: 'from-pink-500 to-rose-500' },
  { id: 'growth', name: '自我成长', icon: GraduationCap, desc: '习惯养成、兴趣培养', color: 'from-amber-500 to-orange-500' },
]

const steps = [
  { num: '01', title: 'AI 对话采集', desc: '通过对话引导，逐步采集你的信息' },
  { num: '02', title: '生成规划方案', desc: 'AI 分析并生成个性化规划' },
  { num: '03', title: '执行与追踪', desc: '拆解任务，每日打卡，进度可视化' },
  { num: '04', title: '积分与成就', desc: '完成目标获得积分，解锁成就' }
]

const stats = [
  { value: '10K+', label: '活跃用户' },
  { value: '50K+', label: '生成规划' },
  { value: '98%', label: '用户满意度' }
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
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="px-6 py-5 border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 via-purple-500 to-rose-500 flex items-center justify-center shadow-lg shadow-purple-100">
              <Rocket className="w-7 h-7 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">LifePath</span>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => setShowPlanTypes(true)}
            className="px-6 py-2.5 rounded-full bg-gray-900 text-white font-medium hover:bg-gray-800 transition-all hover:scale-105"
          >
            开始探索 →
          </motion.button>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-16 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-50 border border-violet-100 text-violet-600 text-sm mb-8">
              <Sparkles className="w-4 h-4" />
              <span>AI 驱动的个性化人生规划助手</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              规划清晰
              <br />
              <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-rose-600 bg-clip-text text-transparent">
                路径可见
              </span>
            </h1>
            
            <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
              通过 AI 深度理解你的性格、经历与目标，生成并可视化展示多元化的人生规划方案
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowPlanTypes(true)}
                className="px-8 py-4 rounded-2xl bg-gray-900 text-white font-semibold text-lg shadow-xl hover:shadow-2xl hover:bg-gray-800 transition-all flex items-center gap-2"
              >
                立即开始
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-2xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-all"
              >
                观看演示
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Plan Types */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">六大规划类型</h2>
            <p className="text-gray-500 text-lg">满足你的人生全方位需求</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {planTypes.map((type, i) => (
              <motion.div
                key={type.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
                onClick={() => handleSelectPlanType(type.id)}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${type.color} flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <type.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{type.name}</h3>
                <p className="text-gray-500 text-sm">{type.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">核心功能</h2>
            <p className="text-gray-500 text-lg">从规划到执行，一站式解决方案</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-3xl bg-gray-50 border border-gray-100 hover:border-gray-200 group"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">使用流程</h2>
            <p className="text-gray-500 text-lg">四步轻松开始你的规划之旅</p>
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
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-500 to-rose-500 flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4 shadow-lg">
                  {step.num}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-12 rounded-[2.5rem] bg-gradient-to-br from-violet-50 via-purple-50 to-rose-50 border border-violet-100"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              准备好开始了吗？
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              让我们一起规划清晰的人生路径
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowPlanTypes(true)}
              className="px-10 py-4 rounded-2xl bg-gray-900 text-white font-semibold text-lg shadow-xl hover:shadow-2xl hover:bg-gray-800 transition-all"
            >
              立即开始使用
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-100">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>© 2026 LifePath — AI 为你指路，每一步都算数</p>
        </div>
      </footer>

      {/* Plan Type Modal */}
      <AnimatePresence>
        {showPlanTypes && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowPlanTypes(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-2xl p-8 rounded-3xl bg-white shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-2">选择你想规划的领域</h2>
              <p className="text-gray-500 mb-6">选择一个开始生成你的专属规划</p>
              
              <div className="grid grid-cols-2 gap-4">
                {planTypes.map(type => (
                  <motion.button
                    key={type.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelectPlanType(type.id)}
                    className="p-4 rounded-2xl bg-gray-50 border border-gray-100 hover:border-gray-300 transition-all text-left"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${type.color} flex items-center justify-center text-white mb-3`}>
                      <type.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-gray-900">{type.name}</h3>
                    <p className="text-gray-500 text-xs">{type.desc}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Login Modal */}
      <AnimatePresence>
        {showLogin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowLogin(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md p-8 rounded-3xl bg-white shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-2">开始你的规划之旅</h2>
              <p className="text-gray-500 mb-6">填写基本信息开始使用</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-2">名字</label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="如何称呼你"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-violet-500 focus:bg-white transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">邮箱</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-violet-500 focus:bg-white transition-colors"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleStart}
                  className="w-full py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-all flex items-center justify-center"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : '开始使用'}
                </motion.button>
              </div>
              <p className="mt-4 text-center text-gray-400 text-sm">
                演示模式，无需密码
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
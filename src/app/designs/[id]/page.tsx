'use client'

import { use } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, Rocket, Target, Zap, Award, Cloud, Sun, Star, Moon, Leaf, Cookie, Sun as SunIcon, Coffee, Heart, Flower2 } from 'lucide-react'

const designs = {
  1: {
    name: '薄荷清新',
    gradient: 'from-emerald-50 via-white to-teal-50',
    primary: 'emerald',
    accent: 'from-emerald-500 to-teal-500',
    icon: Leaf,
    features: [
      { icon: Sparkles, title: 'AI 规划' },
      { icon: Target, title: '目标' },
      { icon: Zap, title: '任务' },
      { icon: Award, title: '成就' },
    ]
  },
  2: {
    name: '樱花粉嫩',
    gradient: 'from-pink-50 via-white to-rose-50',
    primary: 'pink',
    accent: 'from-pink-500 to-rose-500',
    icon: Heart,
    features: [
      { icon: Sparkles, title: 'AI 规划' },
      { icon: Target, title: '目标' },
      { icon: Zap, title: '任务' },
      { icon: Award, title: '成就' },
    ]
  },
  3: {
    name: '蓝天白云',
    gradient: 'from-sky-400 via-sky-100 to-white',
    primary: 'sky',
    accent: 'from-sky-500 to-blue-500',
    icon: Cloud,
    features: [
      { icon: Sparkles, title: 'AI 规划' },
      { icon: Target, title: '目标' },
      { icon: Zap, title: '任务' },
      { icon: Award, title: '成就' },
    ]
  },
  4: {
    name: '薰衣草紫',
    gradient: 'from-violet-100 via-purple-50 to-fuchsia-50',
    primary: 'violet',
    accent: 'from-violet-500 to-purple-600',
    icon: Moon,
    features: [
      { icon: Sparkles, title: 'AI 规划' },
      { icon: Target, title: '目标' },
      { icon: Zap, title: '任务' },
      { icon: Award, title: '成就' },
    ]
  },
  5: {
    name: '焦糖布丁',
    gradient: 'from-amber-50 via-orange-50 to-yellow-50',
    primary: 'amber',
    accent: 'from-amber-500 to-orange-500',
    icon: Cookie,
    features: [
      { icon: Sparkles, title: 'AI 规划' },
      { icon: Target, title: '目标' },
      { icon: Zap, title: '任务' },
      { icon: Award, title: '成就' },
    ]
  },
  6: {
    name: '抹茶绿',
    gradient: 'from-green-50 via-emerald-50 to-teal-50',
    primary: 'green',
    accent: 'from-green-500 to-emerald-500',
    icon: Leaf,
    features: [
      { icon: Sparkles, title: 'AI 规划' },
      { icon: Target, title: '目标' },
      { icon: Zap, title: '任务' },
      { icon: Award, title: '成就' },
    ]
  },
  7: {
    name: '橘子汽水',
    gradient: 'from-orange-100 via-amber-50 to-yellow-50',
    primary: 'orange',
    accent: 'from-orange-500 to-amber-500',
    icon: SunIcon,
    features: [
      { icon: Sparkles, title: 'AI 规划' },
      { icon: Target, title: '目标' },
      { icon: Zap, title: '任务' },
      { icon: Award, title: '成就' },
    ]
  },
  8: {
    name: '奶茶色',
    gradient: 'from-amber-100 via-orange-50 to-yellow-50',
    primary: 'yellow',
    accent: 'from-yellow-500 to-amber-500',
    icon: Coffee,
    features: [
      { icon: Sparkles, title: 'AI 规划' },
      { icon: Target, title: '目标' },
      { icon: Zap, title: '任务' },
      { icon: Award, title: '成就' },
    ]
  },
  9: {
    name: '奶油草莓',
    gradient: 'from-rose-50 via-pink-50 to-white',
    primary: 'rose',
    accent: 'from-rose-500 to-pink-500',
    icon: Heart,
    features: [
      { icon: Sparkles, title: 'AI 规划' },
      { icon: Target, title: '目标' },
      { icon: Zap, title: '任务' },
      { icon: Award, title: '成就' },
    ]
  },
  10: {
    name: '温暖奶油',
    gradient: 'from-orange-100 via-amber-50 to-yellow-50',
    primary: 'amber',
    accent: 'from-orange-400 to-yellow-400',
    icon: Cookie,
    features: [
      { icon: Sparkles, title: 'AI 规划' },
      { icon: Target, title: '目标' },
      { icon: Zap, title: '任务' },
      { icon: Award, title: '成就' },
    ]
  },
}

export default function DesignPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const design = designs[Number(id) as keyof typeof designs]
  
  if (!design) return <div>Not found</div>

  const Icon = design.icon

  return (
    <div className={`min-h-screen bg-gradient-to-br ${design.gradient}`}>
      {/* Header */}
      <header className="px-6 py-5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${design.accent} flex items-center justify-center shadow-lg`}>
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <span className={`text-xl font-bold text-${design.primary}-900`}>LifePath</span>
          </div>
          <button className={`px-5 py-2.5 rounded-full bg-${design.primary}-500 text-white font-medium shadow-lg hover:bg-${design.primary}-600 transition`}>
            开始使用
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-20 pb-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 shadow-sm text-sm mb-8">
              <Sparkles className={`w-4 h-4 text-${design.primary}-500`} />
              <span className={`text-${design.primary}-700`}>AI 驱动的个性化人生规划助手</span>
            </div>
            
            <h1 className={`text-5xl font-bold text-${design.primary}-900 mb-4`}>
              规划清晰
              <br />
              <span className={`text-${design.primary}-600`}>路径可见</span>
            </h1>
            
            <p className={`text-lg text-${design.primary}-700/70 mb-8`}>
              通过 AI 深度理解你的性格、经历与目标
            </p>

            <button className={`px-8 py-4 rounded-2xl bg-gradient-to-r ${design.accent} text-white font-semibold shadow-xl hover:shadow-2xl transition flex items-center gap-2 mx-auto`}>
              立即开始 <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 bg-white/30">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-4 gap-4">
            {design.features.map((feature, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: i * 0.1 }} 
                className="p-5 rounded-3xl bg-white shadow-lg border border-white/50"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${design.accent} flex items-center justify-center text-white mb-3 shadow-lg`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className={`font-semibold text-${design.primary}-900`}>{feature.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
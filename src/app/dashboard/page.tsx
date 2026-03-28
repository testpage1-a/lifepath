'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Rocket, Target, Award, Clock, CheckCircle,
  Sparkles, Loader2, ListTodo, ShoppingBag, Trophy,
  Flame, Zap, ChevronRight, Bell, Search, Plus, MessageCircle, Menu
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Plan {
  id: string
  title: string
  item_count: number
  completed_count: number
  type: string
}

interface Task {
  id: string
  title: string
  points: number
  status: string
}

const planTypeIcons: Record<string, any> = {
  career: '💼',
  learning: '📚',
  travel: '✈️',
  financial: '💰',
  life: '❤️',
  growth: '🌱',
}

export default function Dashboard() {
  const router = useRouter()
  const [plans, setPlans] = useState<Plan[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [points, setPoints] = useState(200)
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    const sessionId = localStorage.getItem('sessionId')
    if (!sessionId) {
      router.push('/')
      return
    }
    
    const storedPlans = localStorage.getItem('plans')
    if (storedPlans) setPlans(JSON.parse(storedPlans))
    
    const storedTasks = localStorage.getItem('tasks')
    if (storedTasks) setTasks(JSON.parse(storedTasks))
    
    setPoints(parseInt(localStorage.getItem('points') || '200'))
    setLoading(false)
  }, [router])

  const handleGeneratePlan = async () => {
    setGenerating(true)
    try {
      const planType = localStorage.getItem('selectedPlanType') || 'career'
      const res = await fetch(`/api/plans?userId=demo-user&type=${planType}`, { method: 'POST' })
      const data = await res.json()
      
      if (data.plans) {
        setPlans(data.plans)
        localStorage.setItem('plans', JSON.stringify(data.plans))
        
        if (data.tasksGenerated) {
          const allItems = data.plans.flatMap((p: any) => p.items || [])
          const newTasks = allItems.slice(0, 6).map((item: any, i: number) => ({
            id: `task-${Date.now()}-${i}`,
            title: item.title,
            points: item.details ? JSON.parse(item.details).points || 20 : 20,
            status: 'pending'
          }))
          setTasks(newTasks)
          localStorage.setItem('tasks', JSON.stringify(newTasks))
        }
      }
    } catch (e) { console.error(e) }
    finally { setGenerating(false) }
  }

  const completionRate = plans.length > 0 
    ? Math.round((plans.reduce((acc, p) => acc + p.completed_count, 0) / Math.max(plans.reduce((acc, p) => acc + p.item_count, 0), 1) * 100)
    : 0

  const pendingTasks = tasks.filter(t => t.status === 'pending').length
  const level = Math.floor(points / 200) + 1

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-5 h-5 text-zinc-600 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-zinc-900 bg-black/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Rocket className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-medium text-white">LifePath</span>
          </Link>
          <div className="flex items-center gap-2">
            <button className="p-1.5 rounded-md text-zinc-500 hover:text-white hover:bg-zinc-900">
              <Search className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-md text-zinc-500 hover:text-white hover:bg-zinc-900">
              <Bell className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-zinc-900">
              <Zap className="w-3 h-3 text-amber-400" />
              <span className="text-xs font-medium text-amber-400">{points}</span>
            </div>
            <div className="w-7 h-7 rounded-md bg-zinc-800 flex items-center justify-center text-white text-xs font-medium">
              U
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-xl font-medium text-white mb-0.5">欢迎回来</h1>
          <p className="text-zinc-500 text-sm">继续完善你的人生规划</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {[
            { label: '规划', value: plans.length, icon: Target },
            { label: '待办', value: pendingTasks, icon: Clock },
            { label: '完成', value: completionRate + '%', icon: CheckCircle },
            { label: '等级', value: 'Lv.' + level, icon: Flame },
          ].map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 8 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: i * 0.03 }}
              className="p-3 rounded-lg bg-zinc-900/50 border border-zinc-800"
            >
              <p className="text-xs text-zinc-500 mb-1">{stat.label}</p>
              <p className="text-lg font-medium text-white">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Actions */}
        <div className="grid grid-cols-5 gap-2 mb-6">
          {[
            { href: '/profile', icon: Target, label: '完善信息', desc: '让 AI 更懂你' },
            { action: handleGeneratePlan, icon: Sparkles, label: generating ? '生成中' : 'AI 规划', desc: '智能生成' },
            { href: '/tasks', icon: ListTodo, label: '任务中心', desc: '管理任务' },
            { href: '/mall', icon: ShoppingBag, label: '积分商城', desc: '兑换好物' },
            { href: '/interview', icon: MessageCircle, label: '面试练习', desc: '简历+JD' },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.03 }}
            >
              {item.href ? (
                <Link href={item.href} className="block p-2.5 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors">
                  <item.icon className="w-4 h-4 text-zinc-400 mb-1.5" />
                  <p className="text-xs font-medium text-white">{item.label}</p>
                  <p className="text-[10px] text-zinc-500">{item.desc}</p>
                </Link>
              ) : (
                <button onClick={item.action} className="w-full p-2.5 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors text-left">
                  {item.icon && <item.icon className={`w-4 h-4 text-zinc-400 mb-1.5 ${item.label === '生成中' ? 'animate-spin' : ''}`} />}
                  <p className="text-xs font-medium text-white">{item.label}</p>
                  <p className="text-[10px] text-zinc-500">{item.desc}</p>
                </button>
              )}
            </motion.div>
          ))}
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-3">
          {/* Plans */}
          <motion.div 
            initial={{ opacity: 0, y: 8 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.4 }}
            className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-white">我的规划</h3>
              <Link href="/achievements" className="text-xs text-zinc-500 hover:text-white">成就</Link>
            </div>
            
            {plans.length === 0 ? (
              <div className="py-6 text-center">
                <p className="text-zinc-600 text-sm mb-3">还没有规划</p>
                <button onClick={handleGeneratePlan} className="text-xs text-white bg-zinc-800 px-3 py-1.5 rounded-md hover:bg-zinc-700">
                  生成规划
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {plans.slice(0, 3).map((plan) => (
                  <div key={plan.id} className="p-2.5 rounded-md bg-zinc-950 border border-zinc-800">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm text-white">{planTypeIcons[plan.type]} {plan.title}</span>
                      <span className="text-xs text-zinc-500">{plan.completed_count}/{plan.item_count}</span>
                    </div>
                    <div className="h-1 rounded-full bg-zinc-800 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{ width: `${(plan.completed_count / Math.max(plan.item_count, 1)) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Tasks */}
          <motion.div 
            initial={{ opacity: 0, y: 8 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.45 }}
            className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-white">今日任务</h3>
              <Link href="/tasks" className="text-xs text-zinc-500 hover:text-white">全部</Link>
            </div>
            
            <div className="space-y-1.5">
              {tasks.slice(0, 4).map((task) => (
                <div key={task.id} className="flex items-center gap-2 p-2 rounded-md bg-zinc-950 border border-zinc-800">
                  <div className={`w-3.5 h-3.5 rounded-full border ${task.status === 'completed' ? 'border-emerald-500 bg-emerald-500' : 'border-zinc-600'}`} />
                  <span className={`text-xs flex-1 ${task.status === 'completed' ? 'text-zinc-500 line-through' : 'text-white'}`}>{task.title}</span>
                  <span className="text-[10px] text-amber-400">+{task.points}</span>
                </div>
              ))}
              {tasks.length === 0 && <p className="text-zinc-600 text-sm py-4 text-center">暂无任务</p>}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
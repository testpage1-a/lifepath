'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Rocket, Target, Award, Clock, CheckCircle,
  Sparkles, Loader2, ListTodo, ShoppingBag, Trophy,
  Flame, Zap, ChevronRight, Bell
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Plan {
  id: string
  title: string
  description: string
  item_count: number
  completed_count: number
  type: string
  items: any[]
}

interface Task {
  id: string
  title: string
  due_date: string
  points: number
  status: string
}

interface User {
  id: string
  email: string
  name: string
}

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [plans, setPlans] = useState<Plan[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [points, setPoints] = useState(200)
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    const sessionId = localStorage.getItem('sessionId')
    const userEmail = localStorage.getItem('userEmail')
    
    if (!sessionId) {
      router.push('/')
      return
    }

    setUser({ id: sessionId, email: userEmail || '', name: userEmail?.split('@')[0] || '' })
    
    const storedPlans = localStorage.getItem('plans')
    if (storedPlans) {
      setPlans(JSON.parse(storedPlans))
    }
    
    const storedTasks = localStorage.getItem('tasks')
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks))
    }
    
    setPoints(parseInt(localStorage.getItem('points') || '200'))
    setLoading(false)
  }, [router])

  const handleGeneratePlan = async () => {
    setGenerating(true)
    try {
      const response = await fetch('/api/plans?userId=demo-user&type=career', {
        method: 'POST'
      })
      const data = await response.json()
      
      if (data.plans) {
        setPlans(data.plans)
        localStorage.setItem('plans', JSON.stringify(data.plans))
        
        if (data.tasksGenerated) {
          const allItems = data.plans.flatMap((p: Plan) => p.items || [])
          const newTasks = allItems.slice(0, 6).map((item: any, i: number) => ({
            id: `task-${Date.now()}-${i}`,
            title: item.title,
            description: item.description,
            due_date: new Date(Date.now() + (i + 1) * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            points: item.details ? JSON.parse(item.details).points || 20 : 20,
            status: 'pending'
          }))
          setTasks(newTasks)
          localStorage.setItem('tasks', JSON.stringify(newTasks))
        }
      }
    } catch (e) {
      console.error(e)
    } finally {
      setGenerating(false)
    }
  }

  const completionRate = plans.length > 0 
    ? Math.round((plans.reduce((acc, p) => acc + p.completed_count, 0) / 
        Math.max(plans.reduce((acc, p) => acc + p.item_count, 0), 1)) * 100)
    : 0

  const pendingTasks = tasks.filter(t => t.status === 'pending').length
  const level = Math.floor(points / 200) + 1

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f]">
        <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-rose-600/10 rounded-full blur-[100px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 bg-[#0a0a0f]/80 backdrop-blur-lg border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-rose-500 flex items-center justify-center">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <span className="text-lg font-bold text-white">LifePath</span>
          </Link>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl bg-white/5 text-slate-400 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20">
              <Zap className="w-4 h-4 text-amber-400" />
              <span className="font-medium text-amber-400">{points}</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-rose-500 flex items-center justify-center text-white font-medium">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
      </header>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            欢迎回来，{user?.name} 👋
          </h1>
          <p className="text-slate-400">继续完善你的人生规划</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.1 }}
            className="p-5 rounded-2xl bg-gradient-to-br from-violet-500/10 to-purple-500/5 border border-violet-500/20"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-violet-400" />
              </div>
              <span className="text-xs text-violet-400">规划</span>
            </div>
            <p className="text-2xl font-bold text-white">{plans.length}</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.2 }}
            className="p-5 rounded-2xl bg-gradient-to-br from-pink-500/10 to-rose-500/5 border border-pink-500/20"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-pink-500/20 flex items-center justify-center">
                <Clock className="w-5 h-5 text-pink-400" />
              </div>
              <span className="text-xs text-pink-400">待办</span>
            </div>
            <p className="text-2xl font-bold text-white">{pendingTasks}</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.3 }}
            className="p-5 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/5 border border-emerald-500/20"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-xs text-emerald-400">完成率</span>
            </div>
            <p className="text-2xl font-bold text-white">{completionRate}%</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.4 }}
            className="p-5 rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/20"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                <Flame className="w-5 h-5 text-amber-400" />
              </div>
              <span className="text-xs text-amber-400">等级</span>
            </div>
            <p className="text-2xl font-bold text-white">Lv.{level}</p>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Link href="/profile">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-2xl bg-gradient-to-br from-violet-500/20 to-purple-500/10 border border-violet-500/20 hover:border-violet-500/40 cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-violet-500/30 flex items-center justify-center text-violet-400">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-medium">完善信息</h3>
                  <p className="text-slate-400 text-xs">让 AI 更懂你</p>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-500 ml-auto" />
              </div>
            </motion.div>
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.55 }}
            whileHover={{ scale: 1.02 }}
            onClick={handleGeneratePlan}
            className="p-4 rounded-2xl bg-gradient-to-br from-rose-500/20 to-pink-500/10 border border-rose-500/20 hover:border-rose-500/40 cursor-pointer transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-rose-500/30 flex items-center justify-center text-rose-400">
                {generating ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="text-white font-medium">{generating ? '生成中...' : 'AI 规划'}</h3>
                <p className="text-slate-400 text-xs">智能生成</p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-500 ml-auto" />
            </div>
          </motion.div>

          <Link href="/tasks">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/20 hover:border-emerald-500/40 cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <ListTodo className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-medium">任务中心</h3>
                  <p className="text-slate-400 text-xs">管理任务</p>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-500 ml-auto" />
              </div>
            </motion.div>
          </Link>

          <Link href="/mall">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.65 }}
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/20 hover:border-amber-500/40 cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-amber-500/30 flex items-center justify-center text-amber-400">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-medium">积分商城</h3>
                  <p className="text-slate-400 text-xs">兑换好物</p>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-500 ml-auto" />
              </div>
            </motion.div>
          </Link>
        </div>

        {/* Plans & Tasks */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Plans */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.7 }}
            className="p-6 rounded-2xl bg-white/[0.02] border border-white/10"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">我的规划</h3>
              <Link href="/achievements" className="text-violet-400 text-sm hover:text-violet-300">成就 →</Link>
            </div>
            
            {plans.length === 0 ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-2xl bg-slate-800 mx-auto mb-3 flex items-center justify-center">
                  <Target className="w-8 h-8 text-slate-600" />
                </div>
                <p className="text-slate-500 mb-4">还没有规划</p>
                <button 
                  onClick={handleGeneratePlan}
                  className="px-4 py-2 rounded-xl bg-violet-500/20 text-violet-400 text-sm hover:bg-violet-500/30 transition-all flex items-center gap-2 mx-auto"
                >
                  <Sparkles className="w-4 h-4" />
                  生成第一个规划
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {plans.slice(0, 3).map((plan) => (
                  <div key={plan.id} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-violet-500/20 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white font-medium">{plan.title}</h4>
                      <span className="text-xs text-slate-500">{plan.completed_count}/{plan.item_count}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div 
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-rose-500"
                        style={{ width: `${(plan.completed_count / Math.max(plan.item_count, 1)) * 100}%` }} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Tasks */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.8 }}
            className="p-6 rounded-2xl bg-white/[0.02] border border-white/10"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">今日任务</h3>
              <Link href="/tasks" className="text-violet-400 text-sm hover:text-violet-300">全部 →</Link>
            </div>
            
            <div className="space-y-3">
              {tasks.slice(0, 4).map((task) => (
                <div key={task.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/20 transition-all">
                  <div className={`w-5 h-5 rounded-full border-2 ${task.status === 'completed' ? 'border-emerald-500 bg-emerald-500' : 'border-slate-600'}`} />
                  <div className="flex-1">
                    <p className={`text-sm ${task.status === 'completed' ? 'text-slate-500 line-through' : 'text-white'}`}>{task.title}</p>
                    <p className="text-amber-400 text-xs">+{task.points} 积分</p>
                  </div>
                </div>
              ))}
              {tasks.length === 0 && (
                <div className="text-center py-8 text-slate-500">
                  <p>暂无任务</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
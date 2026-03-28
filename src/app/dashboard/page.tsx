'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Rocket, Target, Award, Clock, CheckCircle,
  Sparkles, Loader2, ListTodo, ShoppingBag, Trophy,
  Flame, Zap, ChevronRight, Bell, Bone, Dog, PawPrint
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

const planTypeEmojis: Record<string, string> = {
  career: '💼',
  learning: '📚',
  travel: '✈️',
  financial: '💰',
  life: '❤️',
  growth: '🌱',
}

const planTypeColors: Record<string, string> = {
  career: 'from-blue-400 to-indigo-500',
  learning: 'from-violet-400 to-purple-500',
  travel: 'from-teal-400 to-cyan-500',
  financial: 'from-emerald-400 to-green-500',
  life: 'from-pink-400 to-rose-500',
  growth: 'from-amber-400 to-orange-500',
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
      const planType = localStorage.getItem('selectedPlanType') || 'career'
      const response = await fetch(`/api/plans?userId=demo-user&type=${planType}`, {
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-100 to-white">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Dog className="w-12 h-12 text-amber-500" />
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-white to-amber-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 to-rose-300 flex items-center justify-center shadow">
              <Dog className="w-7 h-7 text-white" />
            </div>
            <span className="text-xl font-bold text-amber-900">LifePath</span>
          </Link>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl bg-amber-100 text-amber-600 hover:bg-amber-200 transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 border-2 border-amber-200">
              <Zap className="w-4 h-4 text-amber-500" />
              <span className="font-bold text-amber-600">{points}</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-300 to-rose-300 flex items-center justify-center text-white font-bold shadow">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-amber-900 mb-2">
            欢迎回来，{user?.name} 🐕
          </h1>
          <p className="text-amber-700">继续完善你的人生规划</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.1 }}
            className="p-5 rounded-3xl bg-white border-3 border-violet-100 shadow-md"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-2xl bg-violet-100 flex items-center justify-center text-2xl">
                🎯
              </div>
              <span className="text-xs text-violet-600 font-bold">规划</span>
            </div>
            <p className="text-3xl font-bold text-amber-900">{plans.length}</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.2 }}
            className="p-5 rounded-3xl bg-white border-3 border-pink-100 shadow-md"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-2xl bg-pink-100 flex items-center justify-center text-2xl">
                📋
              </div>
              <span className="text-xs text-pink-600 font-bold">待办</span>
            </div>
            <p className="text-3xl font-bold text-amber-900">{pendingTasks}</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.3 }}
            className="p-5 rounded-3xl bg-white border-3 border-emerald-100 shadow-md"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-2xl">
                ✅
              </div>
              <span className="text-xs text-emerald-600 font-bold">完成率</span>
            </div>
            <p className="text-3xl font-bold text-amber-900">{completionRate}%</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.4 }}
            className="p-5 rounded-3xl bg-white border-3 border-amber-100 shadow-md"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl">
                ⭐
              </div>
              <span className="text-xs text-amber-600 font-bold">等级</span>
            </div>
            <p className="text-3xl font-bold text-amber-900">Lv.{level}</p>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-5 gap-4 mb-8">
          <Link href="/profile">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-3xl bg-white border-3 border-violet-100 shadow-md hover:border-violet-300 hover:shadow-lg cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-violet-100 flex items-center justify-center text-2xl">
                  👤
                </div>
                <div>
                  <h3 className="font-bold text-amber-900">完善信息</h3>
                  <p className="text-amber-600 text-xs">让 AI 更懂你</p>
                </div>
              </div>
            </motion.div>
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.55 }}
            whileHover={{ scale: 1.02 }}
            onClick={handleGeneratePlan}
            className="p-4 rounded-3xl bg-white border-3 border-rose-100 shadow-md hover:border-rose-300 hover:shadow-lg cursor-pointer transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center text-2xl">
                {generating ? '⏳' : '🤖'}
              </div>
              <div>
                <h3 className="font-bold text-amber-900">{generating ? '生成中...' : 'AI 规划'}</h3>
                <p className="text-amber-600 text-xs">智能生成</p>
              </div>
            </div>
          </motion.div>

          <Link href="/tasks">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-3xl bg-white border-3 border-emerald-100 shadow-md hover:border-emerald-300 hover:shadow-lg cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-2xl">
                  📝
                </div>
                <div>
                  <h3 className="font-bold text-amber-900">任务中心</h3>
                  <p className="text-amber-600 text-xs">管理任务</p>
                </div>
              </div>
            </motion.div>
          </Link>

          <Link href="/mall">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.65 }}
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-3xl bg-white border-3 border-amber-100 shadow-md hover:border-amber-300 hover:shadow-lg cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl">
                  🛍️
                </div>
                <div>
                  <h3 className="font-bold text-amber-900">积分商城</h3>
                  <p className="text-amber-600 text-xs">兑换好物</p>
                </div>
              </div>
            </motion.div>
          </Link>

          <Link href="/interview">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-3xl bg-white border-3 border-blue-100 shadow-md hover:border-blue-300 hover:shadow-lg cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl">
                  💼
                </div>
                <div>
                  <h3 className="font-bold text-amber-900">面试练习</h3>
                  <p className="text-amber-600 text-xs">简历+JD对话</p>
                </div>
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
            className="p-6 rounded-3xl bg-white border-3 border-amber-100 shadow-md"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-amber-900">我的规划</h3>
              <Link href="/achievements" className="text-violet-600 text-sm font-bold hover:text-violet-700">成就 🏆</Link>
            </div>
            
            {plans.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-6xl mb-4">🐕</div>
                <p className="text-amber-600 mb-4">还没有规划</p>
                <button 
                  onClick={handleGeneratePlan}
                  className="px-4 py-2 rounded-xl bg-violet-100 text-violet-600 text-sm font-bold hover:bg-violet-200 transition-all flex items-center gap-2 mx-auto"
                >
                  <Sparkles className="w-4 h-4" />
                  生成第一个规划
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {plans.slice(0, 3).map((plan) => (
                  <div key={plan.id} className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-100 hover:border-amber-200 transition-all">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{planTypeEmojis[plan.type] || '📋'}</span>
                      <h4 className="font-bold text-amber-900 flex-1">{plan.title}</h4>
                      <span className="text-xs text-amber-600">{plan.completed_count}/{plan.item_count}</span>
                    </div>
                    <div className="h-2 rounded-full bg-amber-100 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(plan.completed_count / Math.max(plan.item_count, 1)) * 100}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-violet-400 to-rose-400"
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
            className="p-6 rounded-3xl bg-white border-3 border-amber-100 shadow-md"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-amber-900">今日任务</h3>
              <Link href="/tasks" className="text-violet-600 text-sm font-bold hover:text-violet-700">全部 📋</Link>
            </div>
            
            <div className="space-y-3">
              {tasks.slice(0, 4).map((task) => (
                <div key={task.id} className="flex items-center gap-3 p-3 rounded-2xl bg-amber-50 border-2 border-amber-100 hover:border-emerald-200 transition-all">
                  <div className={`w-6 h-6 rounded-full border-3 ${task.status === 'completed' ? 'bg-emerald-500 border-emerald-500' : 'border-amber-300'}`} />
                  <div className="flex-1">
                    <p className={`font-medium ${task.status === 'completed' ? 'text-amber-400 line-through' : 'text-amber-900'}`}>{task.title}</p>
                    <p className="text-amber-500 text-xs">+{task.points} 积分</p>
                  </div>
                </div>
              ))}
              {tasks.length === 0 && (
                <div className="text-center py-8 text-amber-600">
                  <div className="text-4xl mb-2">🦴</div>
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
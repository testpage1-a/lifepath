'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Rocket, Target, Award, Clock, CheckCircle,
  Sparkles, Loader2, ListTodo, ShoppingBag, Trophy,
  Flame, Zap, ChevronRight, Bell, TrendingUp, BookOpen, Plane, Wallet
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

const planTypeIcons: Record<string, any> = {
  career: TrendingUp,
  learning: BookOpen,
  travel: Plane,
  financial: Wallet,
  life: Target,
  growth: Award,
}

const planTypeColors: Record<string, string> = {
  career: 'from-blue-500 to-indigo-500',
  learning: 'from-violet-500 to-purple-500',
  travel: 'from-teal-500 to-cyan-500',
  financial: 'from-emerald-500 to-green-500',
  life: 'from-pink-500 to-rose-500',
  growth: 'from-amber-500 to-orange-500',
}

const planTypeNames: Record<string, string> = {
  career: '职业规划',
  learning: '学习规划',
  travel: '旅行规划',
  financial: '理财规划',
  life: '人生规划',
  growth: '自我成长',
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
      <div className="min-h-screen flex items-center justify-center bg-white">
        <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-rose-500 flex items-center justify-center">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900">LifePath</span>
          </Link>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200">
              <Zap className="w-4 h-4 text-amber-500" />
              <span className="font-medium text-amber-600">{points}</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-rose-500 flex items-center justify-center text-white font-medium">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            欢迎回来，{user?.name} 👋
          </h1>
          <p className="text-gray-500">继续完善你的人生规划</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.1 }}
            className="p-5 rounded-2xl bg-violet-50 border border-violet-100"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
                <Target className="w-5 h-5 text-violet-600" />
              </div>
              <span className="text-xs text-violet-600">规划</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{plans.length}</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.2 }}
            className="p-5 rounded-2xl bg-pink-50 border border-pink-100"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
                <Clock className="w-5 h-5 text-pink-600" />
              </div>
              <span className="text-xs text-pink-600">待办</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{pendingTasks}</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.3 }}
            className="p-5 rounded-2xl bg-emerald-50 border border-emerald-100"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              </div>
              <span className="text-xs text-emerald-600">完成率</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{completionRate}%</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.4 }}
            className="p-5 rounded-2xl bg-amber-50 border border-amber-100"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                <Flame className="w-5 h-5 text-amber-600" />
              </div>
              <span className="text-xs text-amber-600">等级</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">Lv.{level}</p>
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
              className="p-4 rounded-2xl bg-violet-50 border border-violet-100 hover:border-violet-300 cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center text-violet-600">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-gray-900 font-medium">完善信息</h3>
                  <p className="text-gray-500 text-xs">让 AI 更懂你</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 ml-auto" />
              </div>
            </motion.div>
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.55 }}
            whileHover={{ scale: 1.02 }}
            onClick={handleGeneratePlan}
            className="p-4 rounded-2xl bg-rose-50 border border-rose-100 hover:border-rose-300 cursor-pointer transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center text-rose-600">
                {generating ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="text-gray-900 font-medium">{generating ? '生成中...' : 'AI 规划'}</h3>
                <p className="text-gray-500 text-xs">智能生成</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 ml-auto" />
            </div>
          </motion.div>

          <Link href="/tasks">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 hover:border-emerald-300 cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <ListTodo className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-gray-900 font-medium">任务中心</h3>
                  <p className="text-gray-500 text-xs">管理任务</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 ml-auto" />
              </div>
            </motion.div>
          </Link>

          <Link href="/mall">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.65 }}
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-2xl bg-amber-50 border border-amber-100 hover:border-amber-300 cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-gray-900 font-medium">积分商城</h3>
                  <p className="text-gray-500 text-xs">兑换好物</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 ml-auto" />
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
            className="p-6 rounded-2xl bg-gray-50 border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">我的规划</h3>
              <Link href="/achievements" className="text-violet-600 text-sm hover:text-violet-700">成就 →</Link>
            </div>
            
            {plans.length === 0 ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-2xl bg-gray-200 mx-auto mb-3 flex items-center justify-center">
                  <Target className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500 mb-4">还没有规划</p>
                <button 
                  onClick={handleGeneratePlan}
                  className="px-4 py-2 rounded-xl bg-violet-100 text-violet-600 text-sm hover:bg-violet-200 transition-all flex items-center gap-2 mx-auto"
                >
                  <Sparkles className="w-4 h-4" />
                  生成第一个规划
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {plans.slice(0, 3).map((plan) => {
                  const Icon = planTypeIcons[plan.type] || Target
                  const color = planTypeColors[plan.type] || 'from-gray-500 to-gray-600'
                  const name = planTypeNames[plan.type] || plan.type
                  
                  return (
                    <div key={plan.id} className="p-4 rounded-xl bg-white border border-gray-100 hover:border-gray-200 transition-all">
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center text-white`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <h4 className="text-gray-900 font-medium flex-1">{plan.title}</h4>
                        <span className="text-xs text-gray-500">{plan.completed_count}/{plan.item_count}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                        <div 
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-rose-500"
                          style={{ width: `${(plan.completed_count / Math.max(plan.item_count, 1)) * 100}%` }} 
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </motion.div>

          {/* Tasks */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.8 }}
            className="p-6 rounded-2xl bg-gray-50 border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">今日任务</h3>
              <Link href="/tasks" className="text-violet-600 text-sm hover:text-violet-700">全部 →</Link>
            </div>
            
            <div className="space-y-3">
              {tasks.slice(0, 4).map((task) => (
                <div key={task.id} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-gray-100 hover:border-emerald-200 transition-all">
                  <div className={`w-5 h-5 rounded-full border-2 ${task.status === 'completed' ? 'border-emerald-500 bg-emerald-500' : 'border-gray-300'}`} />
                  <div className="flex-1">
                    <p className={`text-sm ${task.status === 'completed' ? 'text-gray-400 line-through' : 'text-gray-900'}`}>{task.title}</p>
                    <p className="text-amber-600 text-xs">+{task.points}</p>
                  </div>
                </div>
              ))}
              {tasks.length === 0 && (
                <div className="text-center py-8 text-gray-500">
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
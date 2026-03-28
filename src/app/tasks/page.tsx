'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, Plus, CheckCircle, Loader2, Clock, Target, Zap, Search, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface Task {
  id: string
  title: string
  description: string
  status: string
  due_date?: string
  points: number
  source: string
}

export default function Tasks() {
  const router = useRouter()
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [completing, setCompleting] = useState<string | null>(null)
  const [showAdd, setShowAdd] = useState(false)
  const [newTask, setNewTask] = useState({ title: '', points: 20 })
  const [points, setPoints] = useState(200)

  useEffect(() => {
    loadTasks()
  }, [])

  const loadTasks = async () => {
    try {
      const res = await fetch('/api/tasks?userId=demo-user')
      const data = await res.json()
      setTasks(data.tasks)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const handleComplete = async (taskId: string) => {
    setCompleting(taskId)
    try {
      const res = await fetch('/api/tasks?userId=demo-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'complete', taskId })
      })
      const data = await res.json()
      
      if (data.success) {
        const newPoints = points + data.pointsEarned
        setPoints(newPoints)
        localStorage.setItem('points', newPoints.toString())
        loadTasks()
      }
    } catch (e) {
      console.error(e)
    } finally {
      setCompleting(null)
    }
  }

  const handleAddTask = async () => {
    if (!newTask.title.trim()) return
    
    try {
      const res = await fetch('/api/tasks?userId=demo-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'create', ...newTask })
      })
      const data = await res.json()
      
      if (data.success) {
        setTasks([data.task, ...tasks])
        setShowAdd(false)
        setNewTask({ title: '', points: 20 })
      }
    } catch (e) {
      console.error(e)
    }
  }

  const pendingTasks = tasks.filter(t => t.status === 'pending')
  const completedTasks = tasks.filter(t => t.status === 'completed')

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0D0D0F] flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-zinc-500 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0D0D0F]">
      <header className="border-b border-white/5 bg-[#0D0D0F]/80 backdrop-blur-xl sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm">
            <ChevronLeft className="w-4 h-4" />
            返回
          </Link>
          <span className="text-sm font-medium text-white">任务中心</span>
          <button onClick={() => setShowAdd(true)} className="p-2 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Points Card */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="mb-6 p-4 rounded-xl bg-zinc-900 border border-zinc-800"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-zinc-500 text-xs">当前积分</p>
              <p className="text-3xl font-semibold text-white">{points}</p>
            </div>
            <div className="text-right">
              <p className="text-zinc-500 text-xs">待完成任务</p>
              <p className="text-xl font-semibold text-white">{pendingTasks.length}</p>
            </div>
          </div>
        </motion.div>

        {/* Pending Tasks */}
        <div className="mb-8">
          <h2 className="text-sm font-medium text-zinc-400 mb-3">待办任务</h2>
          
          {pendingTasks.length === 0 ? (
            <div className="text-center py-10 rounded-xl bg-zinc-900 border border-zinc-800">
              <p className="text-zinc-600 text-sm">太棒了！暂无待办任务</p>
            </div>
          ) : (
            <div className="space-y-2">
              {pendingTasks.map((task, i) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors group"
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => handleComplete(task.id)}
                      disabled={completing === task.id}
                      className="mt-0.5 w-5 h-5 rounded-full border-2 border-zinc-600 hover:border-emerald-500 hover:bg-emerald-500/20 transition-all flex-shrink-0 flex items-center justify-center"
                    >
                      {completing === task.id ? (
                        <Loader2 className="w-3 h-3 animate-spin text-emerald-500" />
                      ) : (
                        <CheckCircle className="w-3 h-3 text-transparent group-hover:text-emerald-500" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-white truncate">{task.title}</h3>
                      {task.description && <p className="text-zinc-500 text-xs mt-1 truncate">{task.description}</p>}
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-amber-400 text-xs">+{task.points}</span>
                        {task.due_date && (
                          <span className="text-zinc-600 text-xs">{task.due_date}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Completed Tasks */}
        {completedTasks.length > 0 && (
          <div>
            <h2 className="text-sm font-medium text-zinc-400 mb-3">已完成 ({completedTasks.length})</h2>
            <div className="space-y-2">
              {completedTasks.map((task) => (
                <div key={task.id} className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/50 opacity-60">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm text-zinc-400 truncate">{task.title}</h3>
                    </div>
                    <span className="text-emerald-500 text-xs">+{task.points}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add Task Modal */}
        <AnimatePresence>
          {showAdd && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
              onClick={() => setShowAdd(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-full max-w-sm p-5 rounded-xl bg-zinc-900 border border-zinc-800"
                onClick={e => e.stopPropagation()}
              >
                <h3 className="text-base font-medium text-white mb-4">添加新任务</h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    value={newTask.title}
                    onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                    placeholder="任务标题"
                    className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-indigo-500"
                  />
                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-zinc-500">积分奖励</span>
                      <span className="text-amber-400">{newTask.points}</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={newTask.points}
                      onChange={e => setNewTask({ ...newTask, points: parseInt(e.target.value) })}
                      className="w-full"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowAdd(false)}
                      className="flex-1 py-2.5 rounded-lg bg-zinc-800 text-zinc-400 text-sm"
                    >
                      取消
                    </button>
                    <button
                      onClick={handleAddTask}
                      className="flex-1 py-2.5 rounded-lg bg-white text-black text-sm font-medium"
                    >
                      添加
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
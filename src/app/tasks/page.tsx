'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, Plus, CheckCircle, Loader2, Clock, Target, Zap, Dog, Bone } from 'lucide-react'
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-100 to-white">
        <Dog className="w-10 h-10 text-amber-500 animate-bounce" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-white to-amber-50">
      <header className="bg-white/80 backdrop-blur-sm shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-amber-700 hover:text-amber-900 font-bold">
            <ChevronLeft className="w-5 h-5" />
            返回
          </Link>
          <span className="text-lg font-bold text-amber-900">任务中心 📝</span>
          <button onClick={() => setShowAdd(true)} className="p-2 rounded-xl bg-amber-100 text-amber-600 hover:bg-amber-200 font-bold">
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Points Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="mb-6 p-5 rounded-3xl bg-white border-4 border-amber-200 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-600 text-sm font-bold">当前积分</p>
              <p className="text-4xl font-bold text-amber-900">{points} ⭐</p>
            </div>
            <div className="text-right">
              <p className="text-amber-600 text-sm font-bold">待完成任务</p>
              <p className="text-2xl font-bold text-amber-900">{pendingTasks.length}</p>
            </div>
          </div>
        </motion.div>

        {/* Pending Tasks */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-amber-900 mb-4 flex items-center gap-2">
            🎯 待办任务
          </h2>
          
          {pendingTasks.length === 0 ? (
            <div className="text-center py-12 rounded-3xl bg-white border-4 border-emerald-100">
              <div className="text-6xl mb-4">🎉</div>
              <p className="text-amber-600 font-bold">太棒了！暂无待办任务</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingTasks.map((task, i) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-4 rounded-3xl bg-white border-3 border-amber-100 hover:border-violet-200 shadow-md transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => handleComplete(task.id)}
                      disabled={completing === task.id}
                      className="mt-1 w-7 h-7 rounded-full border-3 border-amber-300 hover:border-emerald-500 hover:bg-emerald-50 transition-all flex-shrink-0 flex items-center justify-center"
                    >
                      {completing === task.id ? (
                        <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
                      ) : (
                        <CheckCircle className="w-4 h-4 text-transparent group-hover:text-emerald-500" />
                      )}
                    </button>
                    <div className="flex-1">
                      <h3 className="font-bold text-amber-900">{task.title}</h3>
                      {task.description && <p className="text-amber-600 text-sm mt-1">{task.description}</p>}
                      <div className="flex items-center gap-4 mt-3">
                        <span className="text-amber-600 text-sm font-bold flex items-center gap-1">
                          <Zap className="w-3 h-3" />
                          +{task.points}
                        </span>
                        {task.due_date && (
                          <span className="text-amber-400 text-xs flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {task.due_date}
                          </span>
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
            <h2 className="text-lg font-bold text-amber-900 mb-4 flex items-center gap-2">
              ✅ 已完成 ({completedTasks.length})
            </h2>
            <div className="space-y-3">
              {completedTasks.map((task) => (
                <div key={task.id} className="p-4 rounded-3xl bg-emerald-50 border-3 border-emerald-100 opacity-70">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-amber-800">{task.title}</h3>
                      <span className="text-emerald-600 text-sm font-bold">+{task.points}</span>
                    </div>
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
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-900/30"
              onClick={() => setShowAdd(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                className="w-full max-w-md p-6 rounded-3xl bg-white shadow-2xl border-4 border-amber-200"
                onClick={e => e.stopPropagation()}
              >
                <div className="text-center mb-4">
                  <div className="text-5xl mb-2">➕</div>
                  <h3 className="text-xl font-bold text-amber-900">添加新任务</h3>
                </div>
                <div className="space-y-4">
                  <input
                    type="text"
                    value={newTask.title}
                    onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                    placeholder="任务标题"
                    className="w-full px-4 py-3 rounded-2xl bg-amber-50 border-2 border-amber-200 text-amber-900 placeholder-amber-400 focus:outline-none focus:border-violet-400"
                  />
                  <div>
                    <label className="text-amber-700 text-sm font-bold">积分奖励: <span className="text-amber-600">{newTask.points}</span></label>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={newTask.points}
                      onChange={e => setNewTask({ ...newTask, points: parseInt(e.target.value) })}
                      className="w-full mt-2"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowAdd(false)}
                      className="flex-1 py-3 rounded-2xl bg-amber-100 text-amber-700 font-bold"
                    >
                      取消
                    </button>
                    <button
                      onClick={handleAddTask}
                      className="flex-1 py-3 rounded-2xl bg-amber-500 text-white font-bold hover:bg-amber-600"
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
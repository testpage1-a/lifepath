'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, Plus, CheckCircle, Loader2, Clock, Target, Zap } from 'lucide-react'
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
      <div className="min-h-screen flex items-center justify-center bg-white">
        <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ChevronLeft className="w-5 h-5" />
            <span>返回</span>
          </Link>
          <span className="text-lg font-bold text-gray-900">任务中心</span>
          <button onClick={() => setShowAdd(true)} className="p-2 rounded-xl bg-violet-100 text-violet-600 hover:bg-violet-200">
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Points Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="mb-6 p-5 rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50 to-rose-50 border border-amber-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">当前积分</p>
              <p className="text-4xl font-bold text-gray-900">{points}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-500 text-sm">待完成任务</p>
              <p className="text-2xl font-bold text-gray-900">{pendingTasks.length}</p>
            </div>
          </div>
        </motion.div>

        {/* Pending Tasks */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-violet-500" />
            待办任务
          </h2>
          
          {pendingTasks.length === 0 ? (
            <div className="text-center py-12 rounded-2xl bg-gray-50 border border-gray-100">
              <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
              <p className="text-gray-500">太棒了！暂无待办任务</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingTasks.map((task, i) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-4 rounded-2xl bg-white border border-gray-100 hover:border-violet-200 shadow-sm transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => handleComplete(task.id)}
                      disabled={completing === task.id}
                      className="mt-1 w-6 h-6 rounded-full border-2 border-gray-300 hover:border-emerald-500 hover:bg-emerald-50 transition-all flex-shrink-0 flex items-center justify-center"
                    >
                      {completing === task.id ? (
                        <Loader2 className="w-3 h-3 animate-spin text-emerald-500" />
                      ) : (
                        <CheckCircle className="w-3 h-3 text-transparent group-hover:text-emerald-500" />
                      )}
                    </button>
                    <div className="flex-1">
                      <h3 className="text-gray-900 font-medium">{task.title}</h3>
                      {task.description && <p className="text-gray-500 text-sm mt-1">{task.description}</p>}
                      <div className="flex items-center gap-4 mt-3">
                        <span className="text-amber-600 text-sm flex items-center gap-1">
                          <Zap className="w-3 h-3" />
                          +{task.points}
                        </span>
                        {task.due_date && (
                          <span className="text-gray-400 text-xs flex items-center gap-1">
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
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-500" />
              已完成 ({completedTasks.length})
            </h2>
            <div className="space-y-3">
              {completedTasks.map((task) => (
                <div key={task.id} className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 opacity-70">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    <div>
                      <h3 className="text-gray-700 font-medium">{task.title}</h3>
                      <span className="text-emerald-600 text-sm">+{task.points}</span>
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
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20"
              onClick={() => setShowAdd(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-full max-w-md p-6 rounded-3xl bg-white shadow-2xl"
                onClick={e => e.stopPropagation()}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">添加新任务</h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    value={newTask.title}
                    onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                    placeholder="任务标题"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-violet-500"
                  />
                  <div>
                    <label className="text-gray-600 text-sm">积分奖励: <span className="text-amber-600 font-medium">{newTask.points}</span></label>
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
                      className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-700"
                    >
                      取消
                    </button>
                    <button
                      onClick={handleAddTask}
                      className="flex-1 py-3 rounded-xl bg-gray-900 text-white font-medium"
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
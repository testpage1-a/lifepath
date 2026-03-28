'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, Trophy, Lock, Star, Loader2, Zap } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlocked: boolean
  earnedAt: string | null
}

interface Stats {
  totalPoints: number
  completedTasks: number
  pendingTasks: number
  plansCount: number
  level: number
  nextLevelPoints: number
}

export default function Achievements() {
  const router = useRouter()
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [stats, setStats] = useState<Stats>({
    totalPoints: 200,
    completedTasks: 5,
    pendingTasks: 3,
    plansCount: 2,
    level: 2,
    nextLevelPoints: 400
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAchievements()
  }, [])

  const loadAchievements = async () => {
    try {
      const res = await fetch('/api/achievements?userId=demo-user')
      const data = await res.json()
      setAchievements(data.achievements)
      setStats(data.stats)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const progressPercent = Math.min(100, Math.round((stats.totalPoints / stats.nextLevelPoints) * 100))
  const unlockedCount = achievements.filter(a => a.unlocked).length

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
          <span className="text-sm font-medium text-white">成就系统</span>
          <div className="w-14" />
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Level Card */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="mb-6 p-5 rounded-xl bg-zinc-900 border border-zinc-800"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl font-semibold text-white">
              Lv.{stats.level}
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-white">{getLevelTitle(stats.level)}</h2>
              <p className="text-zinc-500 text-sm">{stats.totalPoints} 积分</p>
              <div className="flex items-center gap-1.5 mt-1">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-zinc-500 text-xs">{unlockedCount}/{achievements.length} 成就</span>
              </div>
            </div>
          </div>
          
          {/* Progress */}
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-zinc-500">距离 Lv.{stats.level + 1}</span>
              <span className="text-indigo-400">{stats.nextLevelPoints - stats.totalPoints} 积分</span>
            </div>
            <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.8 }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
              />
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-center">
            <p className="text-lg font-semibold text-white">{stats.completedTasks}</p>
            <p className="text-zinc-600 text-xs">已完成</p>
          </div>
          <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-center">
            <p className="text-lg font-semibold text-white">{stats.pendingTasks}</p>
            <p className="text-zinc-600 text-xs">进行中</p>
          </div>
          <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-center">
            <p className="text-lg font-semibold text-white">{stats.plansCount}</p>
            <p className="text-zinc-600 text-xs">规划数</p>
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h3 className="text-sm font-medium text-zinc-400 mb-3">成就徽章</h3>
          
          <div className="space-y-2">
            {achievements.map((achievement, i) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className={`p-3.5 rounded-xl border transition-colors ${
                  achievement.unlocked 
                    ? 'bg-zinc-900 border-zinc-700' 
                    : 'bg-zinc-900/50 border-zinc-800 opacity-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${
                    achievement.unlocked 
                      ? 'bg-gradient-to-br from-amber-500 to-orange-500' 
                      : 'bg-zinc-800'
                  }`}>
                    {achievement.unlocked ? achievement.icon : <Lock className="w-4 h-4 text-zinc-600" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={`text-sm font-medium ${achievement.unlocked ? 'text-white' : 'text-zinc-500'}`}>
                      {achievement.title}
                    </h4>
                    <p className="text-zinc-600 text-xs truncate">{achievement.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function getLevelTitle(level: number): string {
  const titles = ['初出茅庐', '小试牛刀', '稳步前进', '小有成就', '职场达人', '人生赢家', '大师级', '传奇人物']
  return titles[Math.min(level - 1, titles.length - 1)]
}
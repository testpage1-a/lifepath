'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, Trophy, Lock, Star, Loader2, Zap, Dog } from 'lucide-react'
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
          <span className="text-lg font-bold text-amber-900">成就系统 🏆</span>
          <div className="w-14" />
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Level Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="mb-8 p-6 rounded-3xl bg-white border-4 border-violet-200 shadow-lg"
        >
          <div className="flex items-center gap-5 mb-5">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-300 via-orange-400 to-rose-400 flex items-center justify-center text-4xl font-bold text-white shadow-xl">
              Lv.{stats.level}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-amber-900">{getLevelTitle(stats.level)}</h2>
              <p className="text-amber-600 font-bold">{stats.totalPoints} 积分</p>
              <div className="flex items-center gap-2 mt-1">
                <Zap className="w-4 h-4 text-amber-500" />
                <span className="text-amber-600 text-sm font-bold">{unlockedCount}/{achievements.length} 成就</span>
              </div>
            </div>
          </div>
          
          {/* Progress */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-amber-600 font-bold">距离 Lv.{stats.level + 1}</span>
              <span className="text-violet-600 font-bold">{stats.nextLevelPoints - stats.totalPoints} 积分</span>
            </div>
            <div className="h-4 rounded-full bg-violet-100 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-violet-400 via-purple-400 to-rose-400"
              />
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="p-4 rounded-2xl bg-white border-3 border-emerald-100 text-center">
            <p className="text-2xl font-bold text-amber-900">{stats.completedTasks}</p>
            <p className="text-amber-600 text-xs font-bold">已完成</p>
          </div>
          <div className="p-4 rounded-2xl bg-white border-3 border-violet-100 text-center">
            <p className="text-2xl font-bold text-amber-900">{stats.pendingTasks}</p>
            <p className="text-amber-600 text-xs font-bold">进行中</p>
          </div>
          <div className="p-4 rounded-2xl bg-white border-3 border-amber-100 text-center">
            <p className="text-2xl font-bold text-amber-900">{stats.plansCount}</p>
            <p className="text-amber-600 text-xs font-bold">规划数</p>
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h3 className="text-lg font-bold text-amber-900 mb-4 flex items-center gap-2">
            🏆 成就徽章
          </h3>
          
          <div className="space-y-3">
            {achievements.map((achievement, i) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`p-4 rounded-3xl border-3 transition-all ${
                  achievement.unlocked 
                    ? 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200 shadow-md' 
                    : 'bg-white border-amber-100 opacity-60'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl ${
                    achievement.unlocked 
                      ? 'bg-gradient-to-br from-amber-300 to-orange-400 shadow-lg' 
                      : 'bg-amber-100'
                  }`}>
                    {achievement.unlocked ? achievement.icon : '🔒'}
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-bold ${achievement.unlocked ? 'text-amber-900' : 'text-amber-400'}`}>
                      {achievement.title}
                    </h4>
                    <p className="text-amber-600 text-sm">{achievement.description}</p>
                    {achievement.unlocked && achievement.earnedAt && (
                      <p className="text-amber-500 text-xs mt-1 flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        已获得 • {new Date(achievement.earnedAt).toLocaleDateString()}
                      </p>
                    )}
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
  const titles = [
    '初出茅庐',
    '小试牛刀',
    '稳步前进',
    '小有成就',
    '职场达人',
    '人生赢家',
    '大师级',
    '传奇人物'
  ]
  return titles[Math.min(level - 1, titles.length - 1)]
}
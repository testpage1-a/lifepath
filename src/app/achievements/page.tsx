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
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f]">
        <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-amber-600/10 rounded-full blur-[80px]" />
      </div>

      <header className="relative z-10 bg-[#0a0a0f]/80 backdrop-blur-lg border-b border-white/5">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-white">
            <ChevronLeft className="w-5 h-5" />
            <span>返回</span>
          </Link>
          <span className="text-lg font-bold text-white">成就系统</span>
          <div className="w-14" />
        </div>
      </header>

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-6">
        {/* Level Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="mb-8 p-6 rounded-3xl bg-gradient-to-br from-violet-500/20 via-purple-500/15 to-rose-500/20 border border-violet-500/20"
        >
          <div className="flex items-center gap-5 mb-5">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-400 via-orange-400 to-rose-500 flex items-center justify-center text-4xl font-bold text-white shadow-xl shadow-amber-500/25">
              Lv.{stats.level}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white">{getLevelTitle(stats.level)}</h2>
              <p className="text-slate-400">{stats.totalPoints} 积分</p>
              <div className="flex items-center gap-2 mt-1">
                <Zap className="w-4 h-4 text-amber-400" />
                <span className="text-amber-400 text-sm">{unlockedCount}/{achievements.length} 成就</span>
              </div>
            </div>
          </div>
          
          {/* Progress */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-400">距离 Lv.{stats.level + 1}</span>
              <span className="text-violet-400">{stats.nextLevelPoints - stats.totalPoints} 积分</span>
            </div>
            <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-rose-500"
              />
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
            <p className="text-2xl font-bold text-white">{stats.completedTasks}</p>
            <p className="text-slate-500 text-xs mt-1">已完成</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
            <p className="text-2xl font-bold text-white">{stats.pendingTasks}</p>
            <p className="text-slate-500 text-xs mt-1">进行中</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
            <p className="text-2xl font-bold text-white">{stats.plansCount}</p>
            <p className="text-slate-500 text-xs mt-1">规划数</p>
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            成就徽章
          </h3>
          
          <div className="space-y-3">
            {achievements.map((achievement, i) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`p-4 rounded-2xl border transition-all ${
                  achievement.unlocked 
                    ? 'bg-gradient-to-r from-amber-500/10 to-orange-500/5 border-amber-500/30' 
                    : 'bg-white/[0.02] border-white/10 opacity-60'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl ${
                    achievement.unlocked 
                      ? 'bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/25' 
                      : 'bg-slate-800'
                  }`}>
                    {achievement.unlocked ? achievement.icon : <Lock className="w-6 h-6 text-slate-500" />}
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-semibold ${achievement.unlocked ? 'text-white' : 'text-slate-500'}`}>
                      {achievement.title}
                    </h4>
                    <p className="text-slate-400 text-sm">{achievement.description}</p>
                    {achievement.unlocked && achievement.earnedAt && (
                      <p className="text-amber-400 text-xs mt-1 flex items-center gap-1">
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
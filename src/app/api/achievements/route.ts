import { NextResponse } from 'next/server'

// Achievement definitions
const ACHIEVEMENTS = [
  { id: 'first_step', title: '迈出第一步', description: '完成第一个任务', icon: '🚀', condition: { tasks: 1 } },
  { id: 'week_streak', title: '一周坚持', description: '连续7天完成任务', icon: '🔥', condition: { streak: 7 } },
  { id: 'month_streak', title: '月度达人', description: '连续30天完成任务', icon: '💎', condition: { streak: 30 } },
  { id: 'planner', title: '规划师', description: '创建3个规划', icon: '📋', condition: { plans: 3 } },
  { id: 'learner', title: '终身学习', description: '完成10个学习任务', icon: '📚', condition: { tasks: 10, type: 'learning' } },
  { id: 'centurion', title: '百分达人', description: '累计获得100积分', icon: '🏆', condition: { points: 100 } },
  { id: 'thousand', title: '千分达人', description: '累计获得1000积分', icon: '👑', condition: { points: 1000 } },
  { id: 'career_master', title: '职场大师', description: '完成职业规划所有任务', icon: '💼', condition: { planType: 'career' } },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get('userId') || 'demo-user'
  
  // Demo stats
  const totalPoints = 150
  const completedTasks = 5
  const pendingTasks = 3
  const plansCount = 2
  
  // Check which achievements are unlocked
  const unlockedIds = new Set<string>()
  
  if (completedTasks >= 1) unlockedIds.add('first_step')
  if (totalPoints >= 100) unlockedIds.add('centurion')
  if (totalPoints >= 1000) unlockedIds.add('thousand')
  if (plansCount >= 3) unlockedIds.add('planner')
  
  const achievements = ACHIEVEMENTS.map(a => ({
    ...a,
    unlocked: unlockedIds.has(a.id),
    earnedAt: unlockedIds.has(a.id) ? new Date().toISOString() : null
  }))
  
  return NextResponse.json({ 
    achievements,
    stats: {
      totalPoints,
      completedTasks,
      pendingTasks,
      plansCount,
      level: Math.floor(totalPoints / 200) + 1,
      nextLevelPoints: (Math.floor(totalPoints / 200) + 1) * 200
    }
  })
}
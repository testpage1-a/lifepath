import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Mock AI generation with more detailed plans
async function generateCareerPlan(profile: any) {
  await new Promise(resolve => setTimeout(resolve, 800))
  
  const plans = []
  
  // Career Development Plan
  if (profile.occupation || profile.currentJob) {
    plans.push({
      title: '职业发展路径规划',
      description: `基于您作为 ${profile.occupation || profile.currentJob} 的背景，制定专属发展路线`,
      type: 'career',
      items: [
        {
          title: '技能评估与诊断',
          description: '评估当前核心竞争力，识别待提升领域',
          timeline: '第1-2周',
          type: 'milestone',
          points: 50
        },
        {
          title: '制定技能提升计划',
          description: '根据评估结果，制定3个月技能提升路线',
          timeline: '第3-4周',
          type: 'task',
          points: 30
        },
        {
          title: '获取行业认证',
          description: '考取1-2个行业认可的资格证书',
          timeline: '1-3个月',
          type: 'milestone',
          points: 100
        },
        {
          title: '建立个人品牌',
          description: '在LinkedIn/知乎等技术平台输出内容',
          timeline: '持续进行',
          type: 'task',
          points: 40
        },
        {
          title: '寻求晋升或转型机会',
          description: '准备晋升材料或转型方案',
          timeline: '6-12个月',
          type: 'milestone',
          points: 150
        }
      ]
    })
  }
  
  // Learning Plan
  if (profile.skills && profile.skills.length > 0) {
    plans.push({
      title: '学习成长计划',
      description: `围绕 ${profile.skills.slice(0, 3).join('、')} 制定系统学习方案`,
      type: 'learning',
      items: [
        {
          title: '基础知识巩固',
          description: '复习核心概念，构建知识体系',
          timeline: '第1-4周',
          type: 'task',
          points: 25
        },
        {
          title: '实战项目练习',
          description: '完成2-3个实战项目',
          timeline: '第5-8周',
          type: 'milestone',
          points: 60
        },
        {
          title: '深入学习高级主题',
          description: '学习源码、设计模式等高级内容',
          timeline: '第9-12周',
          type: 'task',
          points: 35
        },
        {
          title: '技术分享与输出',
          description: '将学习成果写成文章或分享',
          timeline: '每月一次',
          type: 'task',
          points: 30
        }
      ]
    })
  }
  
  // Life Balance Plan
  if (profile.values && profile.values.length > 0) {
    const valueLabel = profile.values.includes('平衡') ? '工作生活平衡' : '个人成长'
    plans.push({
      title: '人生平衡规划',
      description: `根据您重视的${profile.values.slice(0, 2).join('、')}，平衡各方面发展`,
      type: 'life',
      items: [
        {
          title: '健康管理',
          description: '每周运动3次，保持良好作息',
          timeline: '持续进行',
          type: 'task',
          points: 20
        },
        {
          title: '人际关系维护',
          description: '每月与朋友/家人至少聚会1次',
          timeline: '每月',
          type: 'task',
          points: 15
        },
        {
          title: '兴趣爱好培养',
          description: '每周安排时间做喜欢的事',
          timeline: '持续进行',
          type: 'task',
          points: 15
        },
        {
          title: '财务规划',
          description: '制定储蓄和投资计划',
          timeline: '第1个月',
          type: 'milestone',
          points: 40
        }
      ]
    })
  }
  
  return plans
}

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get('userId') || 'demo-user'
  const planType = searchParams.get('type') || 'career'
  
  // Get user profile
  const profile = db.profiles.findByUserId(userId)
  
  if (!profile) {
    // Use default profile for demo
    const defaultProfile = {
      occupation: '产品经理',
      currentJob: '负责产品规划与设计',
      skills: ['产品设计', '数据分析', '用户研究'],
      interests: ['技术', '金融'],
      values: ['成长', '意义']
    }
    
    const generatedPlan = await generateCareerPlan(defaultProfile)
    
    // Save plans
    for (const plan of generatedPlan) {
      const planId = crypto.randomUUID()
      
      db.plans.create({
        id: planId,
        userId,
        type: plan.type,
        title: plan.title,
        description: plan.description,
        status: 'active',
        content: JSON.stringify(plan),
        createdAt: new Date(),
        updatedAt: new Date()
      })
      
      // Save plan items
      for (let i = 0; i < plan.items.length; i++) {
        const item = plan.items[i]
        db.planItems.create({
          id: crypto.randomUUID(),
          planId,
          title: item.title,
          description: item.description,
          type: item.type,
          details: JSON.stringify({ timeline: item.timeline, points: item.points }),
          order: i,
          completed: false
        })
      }
    }
    
    const plans = db.plans.findByUser(userId)
    const plansWithItems = plans.map(plan => {
      const items = db.planItems.findByPlanId(plan.id)
      return { 
        ...plan, 
        items, 
        item_count: items.length, 
        completed_count: items.filter(i => i.completed).length 
      }
    })
    
    // Generate tasks from plan items
    const allItems = plansWithItems.flatMap(p => p.items)
    const demoTasks = allItems.slice(0, 5).map((item, i) => ({
      id: crypto.randomUUID(),
      userId,
      title: item.title,
      description: item.description,
      status: 'pending',
      dueDate: new Date(Date.now() + (i + 1) * 7 * 24 * 60 * 60 * 1000),
      points: item.details ? JSON.parse(item.details).points : 20,
      source: 'ai_plan',
      planItemId: item.id
    }))
    
    // Save tasks
    for (const task of demoTasks) {
      db.tasks.create(task)
    }
    
    return NextResponse.json({ 
      success: true, 
      plans: plansWithItems,
      generated: generatedPlan,
      tasksGenerated: demoTasks.length
    })
  }
  
  // Generate plan based on type
  const generatedPlan = await generateCareerPlan(profile)
  
  // Save plans to database
  for (const plan of generatedPlan) {
    const planId = crypto.randomUUID()
    
    db.plans.create({
      id: planId,
      userId,
      type: plan.type,
      title: plan.title,
      description: plan.description,
      status: 'active',
      content: JSON.stringify(plan),
      createdAt: new Date(),
      updatedAt: new Date()
    })
    
    // Save plan items
    for (let i = 0; i < plan.items.length; i++) {
      const item = plan.items[i]
      db.planItems.create({
        id: crypto.randomUUID(),
        planId,
        title: item.title,
        description: item.description,
        type: item.type,
        details: JSON.stringify({ timeline: item.timeline, points: item.points }),
        order: i,
        completed: false
      })
    }
  }
  
  // Get all plans for user
  const plans = db.plans.findByUser(userId)
  
  const plansWithItems = plans.map(plan => {
    const items = db.planItems.findByPlanId(plan.id)
    return { 
      ...plan, 
      items, 
      item_count: items.length, 
      completed_count: items.filter(i => i.completed).length 
    }
  })
  
  return NextResponse.json({ 
    success: true, 
    plans: plansWithItems,
    generated: generatedPlan
  })
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get('userId') || 'demo-user'
  const planType = searchParams.get('type')
  
  const plans = db.plans.findByUser(userId, planType || undefined)
  
  const plansWithItems = plans.map(plan => {
    const items = db.planItems.findByPlanId(plan.id)
    return { 
      ...plan, 
      items, 
      item_count: items.length, 
      completed_count: items.filter(i => i.completed).length 
    }
  })
  
  return NextResponse.json({ plans: plansWithItems })
}
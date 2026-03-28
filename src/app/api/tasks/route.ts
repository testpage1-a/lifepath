import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get('userId') || 'demo-user'
  const status = searchParams.get('status')
  
  let tasks = db.tasks.findByUser(userId)
  
  if (status) {
    tasks = tasks.filter(t => t.status === status)
  }
  
  return NextResponse.json({ tasks: tasks.sort((a, b) => {
    if (a.status === 'pending' && b.status !== 'pending') return -1
    if (a.status !== 'pending' && b.status === 'pending') return 1
    return (a.dueDate?.getTime() || 0) - (b.dueDate?.getTime() || 0)
  })})
}

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get('userId') || 'demo-user'
  
  const data = await request.json()
  
  if (data.action === 'complete') {
    // Complete a task
    const task = db.tasks.update(data.taskId, {
      status: 'completed',
      completedAt: new Date()
    })
    
    if (task) {
      // Add points
      db.pointRecords.create({
        id: crypto.randomUUID(),
        userId,
        amount: task.points,
        reason: `完成任务: ${task.title}`,
        type: 'earn',
        createdAt: new Date()
      })
    }
    
    return NextResponse.json({ success: true, task, pointsEarned: task?.points || 0 })
  }
  
  if (data.action === 'create') {
    // Create a new task
    const task = db.tasks.create({
      id: crypto.randomUUID(),
      userId,
      title: data.title,
      description: data.description || '',
      status: 'pending',
      dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
      points: data.points || 20,
      source: 'manual'
    })
    
    return NextResponse.json({ success: true, task })
  }
  
  return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
}
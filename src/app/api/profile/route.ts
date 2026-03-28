import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function PUT(request: Request) {
  const { searchParams } = new URL(request.url)
  const sessionId = searchParams.get('sessionId')
  
  if (!sessionId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  const data = await request.json()
  
  // Get user ID from session (in real app, use proper auth)
  const userId = sessionId // For demo, use sessionId directly as user ID
  
  // Update profile fields
  const updateData: any = {}
  
  if (data.age !== undefined) updateData.age = data.age
  if (data.education !== undefined) updateData.education = data.education
  if (data.workExperience !== undefined) updateData.workExperience = data.workExperience
  if (data.occupation !== undefined) updateData.occupation = data.occupation
  if (data.currentJob !== undefined) updateData.currentJob = data.currentJob
  if (data.skills !== undefined) updateData.skills = data.skills
  if (data.jobSatisfaction !== undefined) updateData.jobSatisfaction = data.jobSatisfaction
  if (data.interests !== undefined) updateData.interests = data.interests
  if (data.values !== undefined) updateData.values = data.values
  if (data.careerGoals !== undefined) updateData.careerGoals = data.careerGoals
  if (data.concerns !== undefined) updateData.concerns = data.concerns
  if (data.mbtiType !== undefined) updateData.mbtiType = data.mbtiType
  if (data.hollandType !== undefined) updateData.hollandType = data.hollandType
  
  const profile = db.profiles.update(userId, updateData)
  
  return NextResponse.json({ success: true, profile })
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get('userId')
  
  if (!userId) {
    return NextResponse.json({ error: 'Missing userId' }, { status: 400 })
  }
  
  const profile = db.profiles.findByUserId(userId)
  
  if (!profile) {
    return NextResponse.json({ error: 'Profile not found' }, { status: 404 })
  }
  
  return NextResponse.json({ profile })
}
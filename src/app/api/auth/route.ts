import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

// In-memory session store (for demo)
const sessions = new Map()

export async function POST(request: Request) {
  const { email, name } = await request.json()
  
  // Simple upsert
  const existing = db.users.findByEmail(email)
  
  if (existing) {
    // Generate session
    const sessionId = crypto.randomUUID()
    sessions.set(sessionId, existing.id)
    return NextResponse.json({ 
      success: true, 
      user: existing,
      sessionId 
    })
  }
  
  // Create new user
  const userId = crypto.randomUUID()
  const user = db.users.create({
    id: userId,
    email,
    name: name || email.split('@')[0],
    createdAt: new Date(),
    updatedAt: new Date()
  })
  
  // Create empty profile
  db.profiles.create({
    id: crypto.randomUUID(),
    userId: userId,
    skills: [],
    interests: [],
    values: []
  })
  
  const sessionId = crypto.randomUUID()
  sessions.set(sessionId, userId)
  
  return NextResponse.json({ 
    success: true, 
    user,
    sessionId 
  })
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const sessionId = searchParams.get('sessionId')
  
  if (!sessionId || !sessions.has(sessionId)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  const userId = sessions.get(sessionId)
  const user = db.users.findById(userId)
  const profile = db.profiles.findByUserId(userId)
  
  return NextResponse.json({ user, profile })
}
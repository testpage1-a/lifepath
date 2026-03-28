// Simple in-memory database for demo
// In production, use a real database like PostgreSQL

interface User {
  id: string
  email: string
  name: string
  createdAt: Date
  updatedAt: Date
}

interface UserProfile {
  id: string
  userId: string
  age?: number
  education?: string
  workExperience?: string
  occupation?: string
  currentJob?: string
  skills: string[]
  jobSatisfaction?: number
  interests: string[]
  values: string[]
  careerGoals?: string
  concerns?: string
  mbtiType?: string
  hollandType?: string
}

interface Plan {
  id: string
  userId: string
  type: string
  title: string
  description?: string
  status: string
  content: string
  startDate?: Date
  endDate?: Date
  createdAt: Date
  updatedAt: Date
}

interface PlanItem {
  id: string
  planId: string
  title: string
  description?: string
  type: string
  startDate?: Date
  endDate?: Date
  completed: boolean
  completedAt?: Date
  details: string
  order: number
}

interface Task {
  id: string
  userId: string
  title: string
  description?: string
  status: string
  completedAt?: Date
  dueDate?: Date
  remindAt?: Date
  points: number
  source: string
  planItemId?: string
}

interface PointRecord {
  id: string
  userId: string
  amount: number
  reason: string
  type: string
  createdAt: Date
}

// In-memory store
const users = new Map<string, User>()
const profiles = new Map<string, UserProfile>()
const plans = new Map<string, Plan>()
const planItems = new Map<string, PlanItem>()
const tasks = new Map<string, Task>()
const pointRecords = new Map<string, PointRecord>()

export const db = {
  // User operations
  users: {
    findByEmail: (email: string) => Array.from(users.values()).find(u => u.email === email),
    findById: (id: string) => users.get(id),
    create: (user: User) => { users.set(user.id, user); return user },
    update: (id: string, data: Partial<User>) => {
      const user = users.get(id)
      if (user) {
        users.set(id, { ...user, ...data, updatedAt: new Date() })
      }
      return user
    }
  },

  // Profile operations
  profiles: {
    findByUserId: (userId: string) => Array.from(profiles.values()).find(p => p.userId === userId),
    create: (profile: UserProfile) => { profiles.set(profile.id, profile); return profile },
    update: (userId: string, data: Partial<UserProfile>) => {
      const profile = Array.from(profiles.values()).find(p => p.userId === userId)
      if (profile) {
        profiles.set(profile.id, { ...profile, ...data })
        return profile
      }
      return null
    }
  },

  // Plan operations
  plans: {
    findByUser: (userId: string, type?: string) => {
      let result = Array.from(plans.values()).filter(p => p.userId === userId)
      if (type) result = result.filter(p => p.type === type)
      return result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    },
    findById: (id: string) => plans.get(id),
    create: (plan: Plan) => { plans.set(plan.id, plan); return plan },
    update: (id: string, data: Partial<Plan>) => {
      const plan = plans.get(id)
      if (plan) {
        plans.set(id, { ...plan, ...data, updatedAt: new Date() })
      }
      return plan
    }
  },

  // PlanItem operations
  planItems: {
    findByPlanId: (planId: string) => {
      return Array.from(planItems.values())
        .filter(i => i.planId === planId)
        .sort((a, b) => a.order - b.order)
    },
    create: (item: PlanItem) => { planItems.set(item.id, item); return item },
    update: (id: string, data: Partial<PlanItem>) => {
      const item = planItems.get(id)
      if (item) {
        planItems.set(id, { ...item, ...data })
      }
      return item
    }
  },

  // Task operations
  tasks: {
    findByUser: (userId: string) => Array.from(tasks.values()).filter(t => t.userId === userId),
    create: (task: Task) => { tasks.set(task.id, task); return task },
    update: (id: string, data: Partial<Task>) => {
      const task = tasks.get(id)
      if (task) {
        tasks.set(id, { ...task, ...data })
      }
      return task
    }
  },

  // Point operations
  pointRecords: {
    findByUser: (userId: string) => Array.from(pointRecords.values()).filter(p => p.userId === userId),
    create: (record: PointRecord) => { pointRecords.set(record.id, record); return record }
  }
}

export type { User, UserProfile, Plan, PlanItem, Task, PointRecord }
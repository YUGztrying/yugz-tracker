export type TaskStatus = 'todo' | 'in-progress' | 'blocked' | 'completed'

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  createdAt: string
  updatedAt: string
  blockerReason?: string
  priority?: 'low' | 'medium' | 'high'
  tags?: string[]
}

export interface DailySummary {
  id: string
  date: string
  content: string
  createdAt: string
  updatedAt: string
}

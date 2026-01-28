import { Task, DailySummary } from '@/types'

const TASKS_KEY = 'yugzbot_tasks'
const SUMMARIES_KEY = 'yugzbot_summaries'

export function loadTasks(): Task[] {
  if (typeof window === 'undefined') return []
  try {
    const stored = localStorage.getItem(TASKS_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Error loading tasks:', error)
    return []
  }
}

export function saveTasks(tasks: Task[]): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
  } catch (error) {
    console.error('Error saving tasks:', error)
  }
}

export function loadSummaries(): DailySummary[] {
  if (typeof window === 'undefined') return []
  try {
    const stored = localStorage.getItem(SUMMARIES_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Error loading summaries:', error)
    return []
  }
}

export function saveSummaries(summaries: DailySummary[]): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(SUMMARIES_KEY, JSON.stringify(summaries))
  } catch (error) {
    console.error('Error saving summaries:', error)
  }
}

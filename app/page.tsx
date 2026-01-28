'use client'

import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import KanbanBoard from '@/components/KanbanBoard'
import DailySummary from '@/components/DailySummary'
import Header from '@/components/Header'
import { Task, DailySummary as DailySummaryType } from '@/types'
import { loadTasks, saveTasks, loadSummaries, saveSummaries } from '@/lib/storage'

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [summaries, setSummaries] = useState<DailySummaryType[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load data on mount
    const loadedTasks = loadTasks()
    const loadedSummaries = loadSummaries()
    setTasks(loadedTasks)
    setSummaries(loadedSummaries)
    setLoading(false)

    // Set up auto-save interval
    const saveInterval = setInterval(() => {
      saveTasks(tasks)
      saveSummaries(summaries)
    }, 30000) // Save every 30 seconds

    return () => clearInterval(saveInterval)
  }, [tasks, summaries])

  const addTask = (title: string, description: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description,
      status: 'todo',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    const updatedTasks = [...tasks, newTask]
    setTasks(updatedTasks)
    saveTasks(updatedTasks)
  }

  const updateTask = (id: string, updates: Partial<Task>) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, ...updates, updatedAt: new Date().toISOString() } : task
    )
    setTasks(updatedTasks)
    saveTasks(updatedTasks)
  }

  const deleteTask = (id: string) => {
    const updatedTasks = tasks.filter(task => task.id !== id)
    setTasks(updatedTasks)
    saveTasks(updatedTasks)
  }

  const addSummary = (content: string) => {
    const today = format(new Date(), 'yyyy-MM-dd')
    const existingSummary = summaries.find(s => s.date === today)
    
    if (existingSummary) {
      const updatedSummaries = summaries.map(s =>
        s.date === today ? { ...s, content, updatedAt: new Date().toISOString() } : s
      )
      setSummaries(updatedSummaries)
      saveSummaries(updatedSummaries)
    } else {
      const newSummary: DailySummaryType = {
        id: Date.now().toString(),
        date: today,
        content,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      const updatedSummaries = [newSummary, ...summaries]
      setSummaries(updatedSummaries)
      saveSummaries(updatedSummaries)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-400">Loading...</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <KanbanBoard
          tasks={tasks}
          onAddTask={addTask}
          onUpdateTask={updateTask}
          onDeleteTask={deleteTask}
        />
        <DailySummary
          summaries={summaries}
          onAddSummary={addSummary}
        />
      </div>
    </main>
  )
}

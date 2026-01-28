'use client'

import { useState } from 'react'
import { Task, TaskStatus } from '@/types'
import TaskCard from './TaskCard'
import AddTaskModal from './AddTaskModal'

interface KanbanBoardProps {
  tasks: Task[]
  onAddTask: (title: string, description: string) => void
  onUpdateTask: (id: string, updates: Partial<Task>) => void
  onDeleteTask: (id: string) => void
}

const COLUMNS: { status: TaskStatus; label: string; color: string; icon: string }[] = [
  { status: 'todo', label: 'To Do', color: 'bg-gray-700', icon: '📋' },
  { status: 'in-progress', label: 'In Progress', color: 'bg-blue-700', icon: '⚡' },
  { status: 'blocked', label: 'Blocked', color: 'bg-red-700', icon: '🚫' },
  { status: 'completed', label: 'Completed', color: 'bg-green-700', icon: '✅' },
]

export default function KanbanBoard({ tasks, onAddTask, onUpdateTask, onDeleteTask }: KanbanBoardProps) {
  const [showAddModal, setShowAddModal] = useState(false)
  const [draggedTask, setDraggedTask] = useState<string | null>(null)

  const handleDragStart = (taskId: string) => {
    setDraggedTask(taskId)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (status: TaskStatus) => {
    if (draggedTask) {
      onUpdateTask(draggedTask, { status })
      setDraggedTask(null)
    }
  }

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter(task => task.status === status)
  }

  const getStats = () => {
    return {
      todo: tasks.filter(t => t.status === 'todo').length,
      inProgress: tasks.filter(t => t.status === 'in-progress').length,
      blocked: tasks.filter(t => t.status === 'blocked').length,
      completed: tasks.filter(t => t.status === 'completed').length,
      total: tasks.length,
    }
  }

  const stats = getStats()

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-6">
          <h2 className="text-2xl font-bold text-white">Task Board</h2>
          <div className="flex space-x-4 text-sm">
            <span className="text-gray-400">Total: <span className="text-white font-semibold">{stats.total}</span></span>
            <span className="text-blue-400">Active: <span className="font-semibold">{stats.inProgress}</span></span>
            <span className="text-red-400">Blocked: <span className="font-semibold">{stats.blocked}</span></span>
            <span className="text-green-400">Done: <span className="font-semibold">{stats.completed}</span></span>
          </div>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          + Add Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {COLUMNS.map(column => {
          const columnTasks = getTasksByStatus(column.status)
          return (
            <div
              key={column.status}
              className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-4 min-h-[500px]"
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(column.status)}
            >
              <div className={`${column.color} rounded-lg p-3 mb-4`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">{column.icon}</span>
                    <h3 className="font-bold text-white">{column.label}</h3>
                  </div>
                  <span className="bg-white/20 px-2 py-1 rounded text-sm font-semibold">
                    {columnTasks.length}
                  </span>
                </div>
              </div>
              <div className="space-y-3">
                {columnTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onUpdate={onUpdateTask}
                    onDelete={onDeleteTask}
                    onDragStart={handleDragStart}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {showAddModal && (
        <AddTaskModal
          onAdd={onAddTask}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  )
}

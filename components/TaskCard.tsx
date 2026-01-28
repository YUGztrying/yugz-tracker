'use client'

import { useState } from 'react'
import { formatDistanceToNow } from 'date-fns'
import { Task } from '@/types'
import TaskEditModal from './TaskEditModal'

interface TaskCardProps {
  task: Task
  onUpdate: (id: string, updates: Partial<Task>) => void
  onDelete: (id: string) => void
  onDragStart: (taskId: string) => void
}

export default function TaskCard({ task, onUpdate, onDelete, onDragStart }: TaskCardProps) {
  const [showEditModal, setShowEditModal] = useState(false)

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <>
      <div
        draggable
        onDragStart={() => onDragStart(task.id)}
        className="bg-gray-700/50 backdrop-blur-sm rounded-lg p-4 cursor-move hover:bg-gray-700 transition-all duration-200 border border-gray-600 hover:border-gray-500 group"
      >
        <div className="flex items-start justify-between mb-2">
          <h4 className="font-semibold text-white flex-1 pr-2">{task.title}</h4>
          <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => setShowEditModal(true)}
              className="text-blue-400 hover:text-blue-300 p-1"
              title="Edit"
            >
              ✏️
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="text-red-400 hover:text-red-300 p-1"
              title="Delete"
            >
              🗑️
            </button>
          </div>
        </div>

        {task.description && (
          <p className="text-sm text-gray-300 mb-3 line-clamp-3">{task.description}</p>
        )}

        {task.status === 'blocked' && task.blockerReason && (
          <div className="bg-red-900/30 border border-red-700 rounded p-2 mb-3">
            <p className="text-xs text-red-300">
              <span className="font-semibold">Blocker:</span> {task.blockerReason}
            </p>
          </div>
        )}

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-600">
          <div className="flex items-center space-x-2">
            {task.priority && (
              <span className={`${getPriorityColor(task.priority)} px-2 py-1 rounded text-xs font-semibold text-white`}>
                {task.priority.toUpperCase()}
              </span>
            )}
            {task.tags && task.tags.length > 0 && (
              <div className="flex space-x-1">
                {task.tags.slice(0, 2).map((tag, idx) => (
                  <span key={idx} className="bg-gray-600 px-2 py-1 rounded text-xs text-gray-200">
                    #{tag}
                  </span>
                ))}
                {task.tags.length > 2 && (
                  <span className="text-xs text-gray-400">+{task.tags.length - 2}</span>
                )}
              </div>
            )}
          </div>
          <span className="text-xs text-gray-400">
            {formatDistanceToNow(new Date(task.updatedAt), { addSuffix: true })}
          </span>
        </div>
      </div>

      {showEditModal && (
        <TaskEditModal
          task={task}
          onUpdate={onUpdate}
          onClose={() => setShowEditModal(false)}
        />
      )}
    </>
  )
}

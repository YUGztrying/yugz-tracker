'use client'

import { useState } from 'react'
import { format, parseISO } from 'date-fns'
import { DailySummary as DailySummaryType } from '@/types'

interface DailySummaryProps {
  summaries: DailySummaryType[]
  onAddSummary: (content: string) => void
}

export default function DailySummary({ summaries, onAddSummary }: DailySummaryProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [content, setContent] = useState('')

  const today = format(new Date(), 'yyyy-MM-dd')
  const todaySummary = summaries.find(s => s.date === today)

  const handleSave = () => {
    if (content.trim()) {
      onAddSummary(content.trim())
      setIsEditing(false)
    }
  }

  const handleEdit = () => {
    setContent(todaySummary?.content || '')
    setIsEditing(true)
  }

  return (
    <div className="mt-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white flex items-center">
            <span className="text-2xl mr-2">📝</span>
            Daily Summary
          </h2>
          {!isEditing && (
            <button
              onClick={handleEdit}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-all"
            >
              {todaySummary ? 'Edit Today' : 'Add Today&apos;s Summary'}
            </button>
          )}
        </div>

        {isEditing ? (
          <div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="What did YUGZBOT accomplish today? Any challenges or wins?"
              rows={6}
              autoFocus
            />
            <div className="flex space-x-3 mt-3">
              <button
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-all"
              >
                Save Summary
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div>
            {todaySummary ? (
              <div className="bg-gray-700/50 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-blue-400">
                    {format(parseISO(todaySummary.date), 'EEEE, MMMM d, yyyy')}
                  </span>
                  <span className="text-xs text-gray-400">
                    Updated {format(parseISO(todaySummary.updatedAt), 'HH:mm')}
                  </span>
                </div>
                <p className="text-gray-200 whitespace-pre-wrap">{todaySummary.content}</p>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-400">
                <p className="text-lg">No summary for today yet.</p>
                <p className="text-sm mt-2">Click &quot;Add Today&apos;s Summary&quot; to get started!</p>
              </div>
            )}

            {summaries.length > (todaySummary ? 1 : 0) && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-300 mb-3">Previous Summaries</h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {summaries
                    .filter(s => s.date !== today)
                    .slice(0, 7)
                    .map(summary => (
                      <div key={summary.id} className="bg-gray-700/30 rounded-lg p-4">
                        <div className="text-sm font-semibold text-gray-400 mb-2">
                          {format(parseISO(summary.date), 'EEEE, MMMM d, yyyy')}
                        </div>
                        <p className="text-gray-300 text-sm line-clamp-3">{summary.content}</p>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

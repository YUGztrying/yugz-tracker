import { format } from 'date-fns'

export default function Header() {
  return (
    <header className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-2xl font-bold">🤖</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
                YUGZBOT Activity Tracker
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                Real-time task monitoring & progress dashboard
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-400">
              {format(new Date(), 'EEEE, MMMM d, yyyy')}
            </div>
            <div className="text-lg font-semibold text-gray-300">
              {format(new Date(), 'HH:mm')}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

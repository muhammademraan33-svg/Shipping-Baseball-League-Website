import { useState, useEffect } from 'react'
import { Radio, Clock, TrendingUp, AlertCircle } from 'lucide-react'
import { format } from 'date-fns'

const generateLiveUpdates = () => {
  const updates = []
  const teams = ['Colombia Shipping', 'Brazil Ports', 'Argentina Maritime', 'Chile Cargo']
  
  const events = [
    'Home run!',
    'Strikeout',
    'Double play',
    'Run scored',
    'Base hit',
    'Walk',
    'Stolen base',
    'Pitching change',
  ]

  for (let i = 0; i < 20; i++) {
    const now = new Date()
    now.setMinutes(now.getMinutes() - i * 2)
    
    const team1 = teams[Math.floor(Math.random() * teams.length)]
    let team2 = teams[Math.floor(Math.random() * teams.length)]
    while (team2 === team1) {
      team2 = teams[Math.floor(Math.random() * teams.length)]
    }

    updates.push({
      id: i + 1,
      timestamp: now,
      game: `${team1} vs ${team2}`,
      inning: Math.floor(i / 3) + 1,
      event: events[Math.floor(Math.random() * events.length)],
      score: `${Math.floor(Math.random() * 8) + 1}-${Math.floor(Math.random() * 8) + 1}`,
      isLive: i < 3,
    })
  }

  return updates.sort((a, b) => b.timestamp - a.timestamp)
}

export default function LiveFeed() {
  const [updates, setUpdates] = useState(generateLiveUpdates())
  const [autoRefresh, setAutoRefresh] = useState(true)

  useEffect(() => {
    if (!autoRefresh) return

    const interval = setInterval(() => {
      // Simulate new updates
      const newUpdate = {
        id: updates.length + 1,
        timestamp: new Date(),
        game: 'Colombia Shipping vs Brazil Ports',
        inning: Math.floor(Math.random() * 9) + 1,
        event: 'Base hit',
        score: `${Math.floor(Math.random() * 8) + 1}-${Math.floor(Math.random() * 8) + 1}`,
        isLive: true,
      }
      setUpdates(prev => [newUpdate, ...prev].slice(0, 20))
    }, 10000) // Update every 10 seconds

    return () => clearInterval(interval)
  }, [autoRefresh, updates.length])

  const liveGames = updates.filter(u => u.isLive).slice(0, 3)

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Radio className="h-8 w-8 text-red-500 animate-pulse" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Live Game Feed</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real-time updates from games happening right now
          </p>
        </div>

        {/* Auto-refresh Toggle */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-8 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Radio className={`h-5 w-5 ${autoRefresh ? 'text-red-500' : 'text-gray-400'}`} />
            <span className="text-gray-700 font-medium">
              Auto-refresh: {autoRefresh ? 'ON' : 'OFF'}
            </span>
          </div>
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              autoRefresh
                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {autoRefresh ? 'Disable' : 'Enable'}
          </button>
        </div>

        {/* Live Games */}
        {liveGames.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <AlertCircle className="h-6 w-6 text-red-500 mr-2 animate-pulse" />
              Games in Progress
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {liveGames.map((update) => (
                <div
                  key={update.id}
                  className="bg-red-50 border-2 border-red-500 rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-red-700 bg-red-200 px-2 py-1 rounded">
                      LIVE
                    </span>
                    <span className="text-sm text-gray-600">
                      {format(update.timestamp, 'h:mm a')}
                    </span>
                  </div>
                  <div className="font-semibold text-gray-900 mb-1">{update.game}</div>
                  <div className="text-2xl font-bold text-gray-900 mb-2">{update.score}</div>
                  <div className="text-sm text-gray-600">
                    Inning {update.inning} • {update.event}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Feed Updates */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-2 mb-6">
            <TrendingUp className="h-6 w-6 text-primary-600" />
            <h2 className="text-2xl font-bold text-gray-900">Recent Updates</h2>
          </div>
          <div className="space-y-4">
            {updates.map((update) => (
              <div
                key={update.id}
                className={`p-4 rounded-lg border-l-4 ${
                  update.isLive
                    ? 'bg-red-50 border-red-500'
                    : 'bg-gray-50 border-gray-300'
                } hover:shadow-md transition-shadow`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      {update.isLive && (
                        <span className="text-xs font-semibold text-red-700 bg-red-200 px-2 py-1 rounded">
                          LIVE
                        </span>
                      )}
                      <span className="text-sm font-semibold text-gray-900">{update.game}</span>
                    </div>
                    <div className="text-lg font-bold text-gray-900 mb-1">{update.score}</div>
                    <div className="text-sm text-gray-600">
                      Inning {update.inning} • {update.event}
                    </div>
                  </div>
                  <div className="flex items-center text-gray-500 text-sm ml-4">
                    <Clock className="h-4 w-4 mr-1" />
                    {format(update.timestamp, 'h:mm a')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Integration Note */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Live Scoring Integration</h3>
          <p className="text-blue-800">
            This feed is designed to integrate with your live scoring data source. 
            Connect your scoring system API endpoint to display real-time game updates automatically.
          </p>
        </div>
      </div>
    </div>
  )
}

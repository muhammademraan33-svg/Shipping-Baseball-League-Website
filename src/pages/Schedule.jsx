import { useState } from 'react'
import { Calendar, Clock, MapPin, Filter } from 'lucide-react'
import { format, isToday, isPast } from 'date-fns'

const teams = [
  'Colombia Shipping',
  'Brazil Ports',
  'Argentina Maritime',
  'Chile Cargo',
  'Peru Logistics',
  'Bolivia Transport',
  'Paraguay Shipping',
]

const generateSchedule = () => {
  const games = []
  const startDate = new Date(2024, 2, 1) // March 1, 2024
  
  for (let i = 0; i < 30; i++) {
    const gameDate = new Date(startDate)
    gameDate.setDate(startDate.getDate() + i * 3)
    
    const team1 = teams[Math.floor(Math.random() * teams.length)]
    let team2 = teams[Math.floor(Math.random() * teams.length)]
    while (team2 === team1) {
      team2 = teams[Math.floor(Math.random() * teams.length)]
    }
    
    const ports = [
      'Buenos Aires, Argentina',
      'São Paulo, Brazil',
      'Valparaíso, Chile',
      'Cartagena, Colombia',
      'Callao, Peru',
      'Montevideo, Uruguay',
      'Guayaquil, Ecuador',
    ]
    
    games.push({
      id: i + 1,
      date: gameDate,
      time: `${Math.floor(Math.random() * 12) + 10}:00`,
      team1,
      team2,
      location: ports[Math.floor(Math.random() * ports.length)],
      status: isPast(gameDate) ? 'completed' : isToday(gameDate) ? 'today' : 'upcoming',
    })
  }
  
  return games.sort((a, b) => a.date - b.date)
}

const schedule = generateSchedule()

export default function Schedule() {
  const [viewMode, setViewMode] = useState('list') // 'list' or 'calendar'
  const [filterTeam, setFilterTeam] = useState('All')
  const [filterStatus, setFilterStatus] = useState('All')

  const filteredSchedule = schedule.filter((game) => {
    const matchesTeam = filterTeam === 'All' || 
                       game.team1 === filterTeam || 
                       game.team2 === filterTeam
    const matchesStatus = filterStatus === 'All' || game.status === filterStatus
    return matchesTeam && matchesStatus
  })

  const groupedByDate = filteredSchedule.reduce((acc, game) => {
    const dateKey = format(game.date, 'yyyy-MM-dd')
    if (!acc[dateKey]) {
      acc[dateKey] = []
    }
    acc[dateKey].push(game)
    return acc
  }, {})

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Game Schedule</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            View upcoming games and plan your port visits to catch the action
          </p>
        </div>

        {/* Filters and View Toggle */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center space-x-4 flex-1">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={filterTeam}
                onChange={(e) => setFilterTeam(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="All">All Teams</option>
                {teams.map((team) => (
                  <option key={team} value={team}>{team}</option>
                ))}
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="All">All Games</option>
                <option value="upcoming">Upcoming</option>
                <option value="today">Today</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  viewMode === 'list'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                List View
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  viewMode === 'calendar'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Calendar View
              </button>
            </div>
          </div>
        </div>

        {/* Schedule List */}
        {viewMode === 'list' && (
          <div className="space-y-6">
            {Object.entries(groupedByDate).map(([dateKey, games]) => (
              <div key={dateKey} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="bg-primary-600 text-white px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <h2 className="text-xl font-semibold">
                      {format(new Date(dateKey), 'EEEE, MMMM d, yyyy')}
                    </h2>
                    <span className="ml-auto text-sm bg-white/20 px-3 py-1 rounded-full">
                      {games.length} {games.length === 1 ? 'game' : 'games'}
                    </span>
                  </div>
                </div>
                <div className="divide-y divide-gray-200">
                  {games.map((game) => (
                    <div
                      key={game.id}
                      className={`p-6 hover:bg-gray-50 transition-colors ${
                        game.status === 'today' ? 'bg-primary-50 border-l-4 border-primary-600' : ''
                      }`}
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-4 mb-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              game.status === 'completed'
                                ? 'bg-gray-200 text-gray-700'
                                : game.status === 'today'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}>
                              {game.status === 'completed' ? 'Completed' : 
                               game.status === 'today' ? 'Today' : 'Upcoming'}
                            </span>
                            <div className="flex items-center text-gray-500">
                              <Clock className="h-4 w-4 mr-1" />
                              {game.time}
                            </div>
                          </div>
                          <div className="flex items-center space-x-4 mb-2">
                            <span className="text-lg font-semibold text-gray-900">{game.team1}</span>
                            <span className="text-gray-400">vs</span>
                            <span className="text-lg font-semibold text-gray-900">{game.team2}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <MapPin className="h-4 w-4 mr-1" />
                            {game.location}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {game.status === 'upcoming' && (
                            <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                              View Details
                            </button>
                          )}
                          {game.status === 'today' && (
                            <a
                              href="/live"
                              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                            >
                              Watch Live
                            </a>
                          )}
                          {game.status === 'completed' && (
                            <a
                              href="/scores"
                              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                            >
                              View Score
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Calendar View */}
        {viewMode === 'calendar' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center font-semibold text-gray-700 py-2">
                  {day}
                </div>
              ))}
              {/* Calendar grid would go here - simplified for now */}
              <div className="col-span-7 text-center py-12 text-gray-500">
                Calendar view coming soon. Use list view for detailed schedule.
              </div>
            </div>
          </div>
        )}

        {filteredSchedule.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-500 text-lg">No games found matching your filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}

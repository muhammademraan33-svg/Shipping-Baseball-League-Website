import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'

const players = [
  { id: 1, name: 'Carlos Rodriguez', team: 'Colombia Shipping', position: 'Pitcher', number: 1, avg: 0.342, hr: 8, rbi: 24 },
  { id: 2, name: 'João Silva', team: 'Brazil Ports', position: 'Catcher', number: 2, avg: 0.315, hr: 12, rbi: 32 },
  { id: 3, name: 'Diego Martinez', team: 'Argentina Maritime', position: 'First Base', number: 3, avg: 0.298, hr: 15, rbi: 38 },
  { id: 4, name: 'Fernando Torres', team: 'Chile Cargo', position: 'Outfielder', number: 4, avg: 0.331, hr: 10, rbi: 28 },
  { id: 5, name: 'Miguel Vargas', team: 'Peru Logistics', position: 'Shortstop', number: 5, avg: 0.287, hr: 6, rbi: 20 },
  { id: 6, name: 'Luis Morales', team: 'Bolivia Transport', position: 'Third Base', number: 6, avg: 0.305, hr: 9, rbi: 26 },
  { id: 7, name: 'Roberto Benitez', team: 'Paraguay Shipping', position: 'Second Base', number: 7, avg: 0.276, hr: 5, rbi: 18 },
  { id: 8, name: 'Andres Lopez', team: 'Ecuador Express', position: 'Outfielder', number: 8, avg: 0.319, hr: 11, rbi: 30 },
]

export default function Players() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterPosition, setFilterPosition] = useState('All')
  const [filterTeam, setFilterTeam] = useState('All')

  const positions = ['All', ...new Set(players.map(p => p.position))]
  const teams = ['All', ...new Set(players.map(p => p.team))]

  const filteredPlayers = players.filter((player) => {
    const matchesSearch = player.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesPosition = filterPosition === 'All' || player.position === filterPosition
    const matchesTeam = filterTeam === 'All' || player.team === filterTeam
    return matchesSearch && matchesPosition && matchesTeam
  })

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Players</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Browse player profiles, statistics, and performance data
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search players..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <select
              value={filterPosition}
              onChange={(e) => setFilterPosition(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {positions.map((pos) => (
                <option key={pos} value={pos}>{pos === 'All' ? 'All Positions' : pos}</option>
              ))}
            </select>
            <select
              value={filterTeam}
              onChange={(e) => setFilterTeam(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {teams.map((team) => (
                <option key={team} value={team}>{team === 'All' ? 'All Teams' : team}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Players Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlayers.map((player) => (
            <Link
              key={player.id}
              to={`/players/${player.id}`}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-6 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                    {player.name}
                  </h2>
                  <p className="text-gray-600 text-sm">{player.team}</p>
                </div>
                <div className="bg-primary-100 text-primary-700 rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg">
                  {player.number}
                </div>
              </div>
              
              <div className="mb-4">
                <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                  {player.position}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-xs text-gray-600 mb-1">AVG</div>
                  <div className="text-lg font-bold text-gray-900">{player.avg}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-600 mb-1">HR</div>
                  <div className="text-lg font-bold text-gray-900">{player.hr}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-600 mb-1">RBI</div>
                  <div className="text-lg font-bold text-gray-900">{player.rbi}</div>
                </div>
              </div>

              <div className="mt-4 text-primary-600 font-semibold text-sm group-hover:text-primary-700">
                View Profile →
              </div>
            </Link>
          ))}
        </div>

        {filteredPlayers.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-500 text-lg">No players found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Trophy, Calendar, Filter } from 'lucide-react'
import { format } from 'date-fns'

const generateScores = () => {
  const teams = [
    'Colombia Shipping',
    'Brazil Ports',
    'Argentina Maritime',
    'Chile Cargo',
    'Peru Logistics',
    'Bolivia Transport',
    'Paraguay Shipping',
  ]

  const scores = []
  const startDate = new Date(2024, 2, 1)
  
  for (let i = 0; i < 20; i++) {
    const gameDate = new Date(startDate)
    gameDate.setDate(startDate.getDate() + i * 2)
    
    const team1 = teams[Math.floor(Math.random() * teams.length)]
    let team2 = teams[Math.floor(Math.random() * teams.length)]
    while (team2 === team1) {
      team2 = teams[Math.floor(Math.random() * teams.length)]
    }
    
    const score1 = Math.floor(Math.random() * 10) + 1
    const score2 = Math.floor(Math.random() * 10) + 1
    
    scores.push({
      id: i + 1,
      date: gameDate,
      team1,
      team2,
      score1,
      score2,
      status: 'final',
      highlights: [
        `${team1} scored 3 runs in the 5th inning`,
        `${team2} hit a home run in the 7th`,
      ],
    })
  }
  
  return scores.sort((a, b) => b.date - a.date)
}

const scores = generateScores()

export default function Scores() {
  const [filterTeam, setFilterTeam] = useState('All')
  const [sortBy, setSortBy] = useState('date')

  const allTeams = [...new Set(scores.flatMap(s => [s.team1, s.team2]))]

  const filteredScores = scores
    .filter((game) => {
      if (filterTeam === 'All') return true
      return game.team1 === filterTeam || game.team2 === filterTeam
    })
    .sort((a, b) => {
      if (sortBy === 'date') return b.date - a.date
      return 0
    })

  const standings = allTeams.map((team) => {
    const games = scores.filter(s => s.team1 === team || s.team2 === team)
    const wins = games.filter(g => 
      (g.team1 === team && g.score1 > g.score2) || 
      (g.team2 === team && g.score2 > g.score1)
    ).length
    const losses = games.length - wins
    
    return {
      team,
      wins,
      losses,
      winPercentage: games.length > 0 ? (wins / games.length).toFixed(3) : '0.000',
    }
  }).sort((a, b) => {
    if (b.winPercentage !== a.winPercentage) {
      return parseFloat(b.winPercentage) - parseFloat(a.winPercentage)
    }
    return b.wins - a.wins
  })

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Game Scores</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            View final scores, game highlights, and league standings
          </p>
        </div>

        {/* Standings Table */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center space-x-2 mb-6">
            <Trophy className="h-6 w-6 text-yellow-500" />
            <h2 className="text-2xl font-bold text-gray-900">League Standings</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Rank</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Team</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Wins</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Losses</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Win %</th>
                </tr>
              </thead>
              <tbody>
                {standings.map((team, index) => (
                  <tr
                    key={team.team}
                    className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                      index < 3 ? 'bg-yellow-50' : ''
                    }`}
                  >
                    <td className="py-3 px-4">
                      <span className={`font-semibold ${
                        index === 0 ? 'text-yellow-600' :
                        index === 1 ? 'text-gray-400' :
                        index === 2 ? 'text-orange-600' : 'text-gray-700'
                      }`}>
                        {index + 1}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-900">{team.team}</td>
                    <td className="py-3 px-4 text-center text-gray-700">{team.wins}</td>
                    <td className="py-3 px-4 text-center text-gray-700">{team.losses}</td>
                    <td className="py-3 px-4 text-center text-gray-700">{team.winPercentage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={filterTeam}
              onChange={(e) => setFilterTeam(e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="All">All Teams</option>
              {allTeams.map((team) => (
                <option key={team} value={team}>{team}</option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="date">Sort by Date</option>
            </select>
          </div>
        </div>

        {/* Scores List */}
        <div className="space-y-4">
          {filteredScores.map((game) => {
            const winner = game.score1 > game.score2 ? game.team1 : game.team2
            return (
              <div
                key={game.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2 text-gray-500">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">
                      {format(game.date, 'MMMM d, yyyy')}
                    </span>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                    Final
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                  <div className={`text-center md:text-right ${game.team1 === winner ? 'font-bold text-primary-600' : 'text-gray-700'}`}>
                    <div className="text-lg">{game.team1}</div>
                    <div className="text-3xl font-bold mt-2">{game.score1}</div>
                  </div>
                  
                  <div className="text-center text-gray-400 font-semibold">
                    VS
                  </div>
                  
                  <div className={`text-center md:text-left ${game.team2 === winner ? 'font-bold text-primary-600' : 'text-gray-700'}`}>
                    <div className="text-lg">{game.team2}</div>
                    <div className="text-3xl font-bold mt-2">{game.score2}</div>
                  </div>
                </div>

                {game.highlights && game.highlights.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Game Highlights:</h4>
                    <ul className="space-y-1">
                      {game.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-start">
                          <span className="text-primary-600 mr-2">•</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {filteredScores.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-500 text-lg">No scores found matching your filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}

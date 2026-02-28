import { useParams, Link } from 'react-router-dom'
import { MapPin, Users, Trophy, Calendar } from 'lucide-react'

const teams = {
  1: {
    id: 1,
    name: 'Colombia Shipping',
    location: 'Cartagena, Colombia',
    region: 'Colombia',
    wins: 12,
    losses: 3,
    logo: '🇨🇴',
    colors: ['#FFCD00', '#003893'],
    founded: 2024,
    captain: 'Carlos Rodriguez',
    players: 25,
    description: 'Colombia Shipping is one of the founding teams of the Shipping Baseball League. Based in the historic port of Cartagena, the team brings together crew members from various shipping routes across the Caribbean and Pacific.',
    recentGames: [
      { opponent: 'Brazil Ports', result: 'W', score: '8-5', date: '2024-03-15' },
      { opponent: 'Argentina Maritime', result: 'W', score: '6-4', date: '2024-03-12' },
      { opponent: 'Chile Cargo', result: 'L', score: '3-7', date: '2024-03-08' },
    ],
    roster: [
      { name: 'Carlos Rodriguez', position: 'Pitcher', number: 1 },
      { name: 'Juan Martinez', position: 'Catcher', number: 2 },
      { name: 'Pedro Gomez', position: 'First Base', number: 3 },
      { name: 'Luis Fernandez', position: 'Second Base', number: 4 },
      { name: 'Miguel Torres', position: 'Shortstop', number: 5 },
      { name: 'Andres Lopez', position: 'Third Base', number: 6 },
    ],
  },
}

export default function TeamDetail() {
  const { id } = useParams()
  const team = teams[id]

  if (!team) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Team Not Found</h1>
          <Link to="/teams" className="text-primary-600 hover:text-primary-700">
            ← Back to Teams
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/teams" className="text-primary-600 hover:text-primary-700 mb-6 inline-block">
          ← Back to Teams
        </Link>

        {/* Team Header */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div
            className="h-48 flex items-center justify-center text-8xl"
            style={{
              background: `linear-gradient(135deg, ${team.colors[0]} 0%, ${team.colors[1] || team.colors[0]} 100%)`,
            }}
          >
            {team.logo}
          </div>
          <div className="p-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{team.name}</h1>
            <div className="flex flex-wrap items-center gap-6 mb-6">
              <div className="flex items-center text-gray-600">
                <MapPin className="h-5 w-5 mr-2" />
                {team.location}
              </div>
              <div className="flex items-center text-gray-600">
                <Users className="h-5 w-5 mr-2" />
                {team.players} Players
              </div>
              <div className="flex items-center text-gray-600">
                <Trophy className="h-5 w-5 mr-2" />
                {team.wins}-{team.losses} Record
              </div>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">{team.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Games */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Calendar className="h-6 w-6 text-primary-600" />
                <h2 className="text-2xl font-bold text-gray-900">Recent Games</h2>
              </div>
              <div className="space-y-4">
                {team.recentGames.map((game, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div>
                      <div className="font-semibold text-gray-900">vs {game.opponent}</div>
                      <div className="text-sm text-gray-600">{game.date}</div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-lg font-semibold text-gray-900">{game.score}</span>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          game.result === 'W'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {game.result === 'W' ? 'Win' : 'Loss'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Team Roster */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Users className="h-6 w-6 text-primary-600" />
                <h2 className="text-2xl font-bold text-gray-900">Team Roster</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">#</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Position</th>
                    </tr>
                  </thead>
                  <tbody>
                    {team.roster.map((player, idx) => (
                      <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4 font-semibold text-gray-900">{player.number}</td>
                        <td className="py-3 px-4">
                          <Link
                            to={`/players/${player.name.replace(/\s+/g, '-').toLowerCase()}`}
                            className="text-primary-600 hover:text-primary-700 font-medium"
                          >
                            {player.name}
                          </Link>
                        </td>
                        <td className="py-3 px-4 text-gray-700">{player.position}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Link
                to="/players"
                className="mt-4 inline-block text-primary-600 hover:text-primary-700 font-semibold"
              >
                View All Players →
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Team Stats */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Team Statistics</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-600">Win Percentage</span>
                    <span className="text-sm font-semibold text-gray-900">
                      {((team.wins / (team.wins + team.losses)) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${(team.wins / (team.wins + team.losses)) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-600 mb-1">Total Games</div>
                  <div className="text-2xl font-bold text-gray-900">{team.wins + team.losses}</div>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-600 mb-1">Captain</div>
                  <div className="text-lg font-semibold text-gray-900">{team.captain}</div>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-600 mb-1">Founded</div>
                  <div className="text-lg font-semibold text-gray-900">{team.founded}</div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Links</h3>
              <div className="space-y-2">
                <Link
                  to="/schedule"
                  className="block text-primary-600 hover:text-primary-700 font-medium"
                >
                  View Schedule →
                </Link>
                <Link
                  to="/scores"
                  className="block text-primary-600 hover:text-primary-700 font-medium"
                >
                  View Scores →
                </Link>
                <Link
                  to="/gallery"
                  className="block text-primary-600 hover:text-primary-700 font-medium"
                >
                  Team Photos →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

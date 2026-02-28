import { useParams, Link } from 'react-router-dom'
import { TrendingUp, Award } from 'lucide-react'

const players = {
  1: {
    id: 1,
    name: 'Carlos Rodriguez',
    team: 'Colombia Shipping',
    position: 'Pitcher',
    number: 1,
    age: 28,
    height: "6'2\"",
    weight: '195 lbs',
    battingAvg: 0.342,
    homeRuns: 8,
    rbi: 24,
    era: 2.85,
    wins: 5,
    losses: 1,
    bio: 'Carlos Rodriguez is the captain and ace pitcher for Colombia Shipping. With over 10 years of experience playing baseball in various ports, he brings leadership and skill to the team.',
    achievements: [
      'League All-Star 2024',
      'Pitcher of the Month - March 2024',
      'Team Captain',
    ],
  },
}

export default function PlayerDetail() {
  const { id } = useParams()
  const player = players[id]

  if (!player) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Player Not Found</h1>
          <Link to="/players" className="text-primary-600 hover:text-primary-700">
            ← Back to Players
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/players" className="text-primary-600 hover:text-primary-700 mb-6 inline-block">
          ← Back to Players
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Player Header */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">{player.name}</h1>
                  <p className="text-xl text-gray-600">{player.team}</p>
                </div>
                <div className="bg-primary-100 text-primary-700 rounded-full w-20 h-20 flex items-center justify-center font-bold text-3xl">
                  {player.number}
                </div>
              </div>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium">
                  {player.position}
                </span>
                <span className="text-gray-600">Age: {player.age}</span>
                <span className="text-gray-600">Height: {player.height}</span>
                <span className="text-gray-600">Weight: {player.weight}</span>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">{player.bio}</p>
            </div>

            {/* Statistics */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center space-x-2 mb-6">
                <TrendingUp className="h-6 w-6 text-primary-600" />
                <h2 className="text-2xl font-bold text-gray-900">Statistics</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Batting Average</div>
                  <div className="text-3xl font-bold text-gray-900">{player.battingAvg}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Home Runs</div>
                  <div className="text-3xl font-bold text-gray-900">{player.homeRuns}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">RBI</div>
                  <div className="text-3xl font-bold text-gray-900">{player.rbi}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">ERA</div>
                  <div className="text-3xl font-bold text-gray-900">{player.era}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Wins</div>
                  <div className="text-3xl font-bold text-gray-900">{player.wins}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Losses</div>
                  <div className="text-3xl font-bold text-gray-900">{player.losses}</div>
                </div>
              </div>
            </div>

            {/* Achievements */}
            {player.achievements && player.achievements.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center space-x-2 mb-6">
                  <Award className="h-6 w-6 text-primary-600" />
                  <h2 className="text-2xl font-bold text-gray-900">Achievements</h2>
                </div>
                <div className="space-y-3">
                  {player.achievements.map((achievement, idx) => (
                    <div key={idx} className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                      <Award className="h-5 w-5 text-yellow-600" />
                      <span className="text-gray-900 font-medium">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Team</h3>
              <Link
                to={`/teams/${player.team.replace(/\s+/g, '-').toLowerCase()}`}
                className="text-primary-600 hover:text-primary-700 font-semibold"
              >
                {player.team} →
              </Link>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Links</h3>
              <div className="space-y-2">
                <Link
                  to="/scores"
                  className="block text-primary-600 hover:text-primary-700 font-medium"
                >
                  View Scores →
                </Link>
                <Link
                  to="/schedule"
                  className="block text-primary-600 hover:text-primary-700 font-medium"
                >
                  View Schedule →
                </Link>
                <Link
                  to="/gallery"
                  className="block text-primary-600 hover:text-primary-700 font-medium"
                >
                  View Gallery →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Users, MapPin, Search } from 'lucide-react'

const teams = [
  {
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
  },
  {
    id: 2,
    name: 'Brazil Ports',
    location: 'São Paulo, Brazil',
    region: 'Brazil-Central',
    wins: 10,
    losses: 5,
    logo: '🇧🇷',
    colors: ['#009739', '#FEDD00'],
    founded: 2024,
    captain: 'João Silva',
    players: 28,
  },
  {
    id: 3,
    name: 'Argentina Maritime',
    location: 'Buenos Aires, Argentina',
    region: 'Argentina-Central',
    wins: 11,
    losses: 4,
    logo: '🇦🇷',
    colors: ['#75AADB', '#FFFFFF'],
    founded: 2024,
    captain: 'Diego Martinez',
    players: 22,
  },
  {
    id: 4,
    name: 'Chile Cargo',
    location: 'Valparaíso, Chile',
    region: 'Chile',
    wins: 9,
    losses: 6,
    logo: '🇨🇱',
    colors: ['#0039A6', '#FFFFFF'],
    founded: 2024,
    captain: 'Fernando Torres',
    players: 24,
  },
  {
    id: 5,
    name: 'Peru Logistics',
    location: 'Callao, Peru',
    region: 'Peru',
    wins: 8,
    losses: 7,
    logo: '🇵🇪',
    colors: ['#D91023', '#FFFFFF'],
    founded: 2024,
    captain: 'Miguel Vargas',
    players: 23,
  },
  {
    id: 6,
    name: 'Bolivia Transport',
    location: 'La Paz, Bolivia',
    region: 'Bolivia-Central',
    wins: 7,
    losses: 8,
    logo: '🇧🇴',
    colors: ['#007934', '#F9B233'],
    founded: 2024,
    captain: 'Luis Morales',
    players: 20,
  },
  {
    id: 7,
    name: 'Paraguay Shipping',
    location: 'Asunción, Paraguay',
    region: 'Paraguay',
    wins: 6,
    losses: 9,
    logo: '🇵🇾',
    colors: ['#D52B1E', '#0038A8'],
    founded: 2024,
    captain: 'Roberto Benitez',
    players: 21,
  },
  {
    id: 8,
    name: 'Ecuador Express',
    location: 'Guayaquil, Ecuador',
    region: 'Ecuador',
    wins: 5,
    losses: 10,
    logo: '🇪🇨',
    colors: ['#FFD700', '#0033A0'],
    founded: 2024,
    captain: 'Andres Lopez',
    players: 19,
  },
]

export default function Teams() {
  const location = useLocation()
  const [searchQuery, setSearchQuery] = useState('')
  const [filterRegion, setFilterRegion] = useState(
    location.state?.filter ? location.state.filter.replace(/-/g, ' ') : 'All'
  )

  const regions = ['All', ...new Set(teams.map(t => t.region))]

  const filteredTeams = teams.filter((team) => {
    const matchesSearch = team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         team.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRegion = filterRegion === 'All' || team.region === filterRegion
    return matchesSearch && matchesRegion
  })

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Teams</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore all teams competing in the Shipping Baseball League
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search teams..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <select
              value={filterRegion}
              onChange={(e) => setFilterRegion(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region === 'All' ? 'All Regions' : region}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Teams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeams.map((team) => (
            <Link
              key={team.id}
              to={`/teams/${team.id}`}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div
                className="h-32 flex items-center justify-center text-6xl"
                style={{
                  background: `linear-gradient(135deg, ${team.colors[0]} 0%, ${team.colors[1] || team.colors[0]} 100%)`,
                }}
              >
                {team.logo}
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {team.name}
                </h2>
                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin className="h-4 w-4 mr-2" />
                  {team.location}
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-sm text-gray-600 mb-1">Record</div>
                    <div className="text-lg font-semibold text-gray-900">
                      {team.wins}-{team.losses}
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-sm text-gray-600 mb-1">Players</div>
                    <div className="text-lg font-semibold text-gray-900 flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {team.players}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-sm text-gray-600">Captain: {team.captain}</span>
                  <span className="text-primary-600 font-semibold group-hover:text-primary-700">
                    View Details →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredTeams.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-500 text-lg">No teams found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}

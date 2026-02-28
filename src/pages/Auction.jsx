import { useState } from 'react'
import { Gavel, Clock, AlertCircle, CheckCircle, ExternalLink } from 'lucide-react'

const franchiseSlots = [
  {
    id: 1,
    name: 'Colombia Shipping',
    location: 'Cartagena, Colombia',
    status: 'sold',
    winningBid: '$125,000',
    bidder: 'Colombia Maritime Corp',
  },
  {
    id: 2,
    name: 'Brazil Ports',
    location: 'São Paulo, Brazil',
    status: 'sold',
    winningBid: '$145,000',
    bidder: 'Brazil Logistics Group',
  },
  {
    id: 3,
    name: 'Argentina Maritime',
    location: 'Buenos Aires, Argentina',
    status: 'active',
    currentBid: '$98,000',
    minBid: '$100,000',
    bidders: 5,
  },
  {
    id: 4,
    name: 'Chile Cargo',
    location: 'Valparaíso, Chile',
    status: 'active',
    currentBid: '$87,000',
    minBid: '$90,000',
    bidders: 3,
  },
  {
    id: 5,
    name: 'Peru Logistics',
    location: 'Callao, Peru',
    status: 'active',
    currentBid: '$76,000',
    minBid: '$80,000',
    bidders: 4,
  },
  {
    id: 6,
    name: 'Bolivia Transport',
    location: 'La Paz, Bolivia',
    status: 'upcoming',
    reservePrice: '$70,000',
    startDate: '2024-01-25',
  },
  {
    id: 7,
    name: 'Paraguay Shipping',
    location: 'Asunción, Paraguay',
    status: 'upcoming',
    reservePrice: '$65,000',
    startDate: '2024-01-26',
  },
  {
    id: 8,
    name: 'Ecuador Express',
    location: 'Guayaquil, Ecuador',
    status: 'upcoming',
    reservePrice: '$68,000',
    startDate: '2024-01-27',
  },
  {
    id: 9,
    name: 'Uruguay Maritime',
    location: 'Montevideo, Uruguay',
    status: 'upcoming',
    reservePrice: '$62,000',
    startDate: '2024-01-28',
  },
  {
    id: 10,
    name: 'Venezuela Ports',
    location: 'Caracas, Venezuela',
    status: 'upcoming',
    reservePrice: '$75,000',
    startDate: '2024-01-29',
  },
  {
    id: 11,
    name: 'Guyana Shipping',
    location: 'Georgetown, Guyana',
    status: 'upcoming',
    reservePrice: '$60,000',
    startDate: '2024-01-30',
  },
  {
    id: 12,
    name: 'Suriname Logistics',
    location: 'Paramaribo, Suriname',
    status: 'upcoming',
    reservePrice: '$58,000',
    startDate: '2024-01-31',
  },
  {
    id: 13,
    name: 'French Guiana Transport',
    location: 'Cayenne, French Guiana',
    status: 'upcoming',
    reservePrice: '$55,000',
    startDate: '2024-02-01',
  },
  {
    id: 14,
    name: 'Central America Shipping',
    location: 'Panama City, Panama',
    status: 'upcoming',
    reservePrice: '$72,000',
    startDate: '2024-02-02',
  },
  {
    id: 15,
    name: 'Caribbean Maritime',
    location: 'Kingston, Jamaica',
    status: 'upcoming',
    reservePrice: '$68,000',
    startDate: '2024-02-03',
  },
]

export default function Auction() {
  const [filterStatus, setFilterStatus] = useState('All')

  const filteredSlots = franchiseSlots.filter((slot) => {
    return filterStatus === 'All' || slot.status === filterStatus
  })

  const activeCount = franchiseSlots.filter(s => s.status === 'active').length
  const soldCount = franchiseSlots.filter(s => s.status === 'sold').length
  const upcomingCount = franchiseSlots.filter(s => s.status === 'upcoming').length

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Gavel className="h-10 w-10 text-primary-600" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Franchise Auction</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Bid on one of 15 inaugural franchise slots in the Shipping Baseball League. 
            Own a piece of history and join us in promoting world peace through baseball.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">{activeCount}</div>
            <div className="text-gray-600">Active Auctions</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">{soldCount}</div>
            <div className="text-gray-600">Franchises Sold</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">{upcomingCount}</div>
            <div className="text-gray-600">Upcoming Auctions</div>
          </div>
        </div>

        {/* Bidding Rules */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold mb-6">Bidding Rules & Guidelines</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold mb-3">How to Bid</h3>
              <ul className="space-y-2 text-primary-100">
                <li>• Register on our auction platform (link below)</li>
                <li>• Verify your shipping company credentials</li>
                <li>• Place bids on available franchise slots</li>
                <li>• Minimum bid increments: $5,000</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">Important Information</h3>
              <ul className="space-y-2 text-primary-100">
                <li>• All auctions have reserve prices</li>
                <li>• Winning bidders must sign franchise agreement</li>
                <li>• Payment terms: 50% deposit, 50% within 30 days</li>
                <li>• Franchise includes team name, logo rights, and league participation</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-primary-400">
            <a
              href="#"
              className="inline-flex items-center space-x-2 bg-white text-primary-700 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
            >
              <span>Go to Auction Platform</span>
              <ExternalLink className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Filter */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 font-medium">Filter by Status:</span>
            <button
              onClick={() => setFilterStatus('All')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'All'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({franchiseSlots.length})
            </button>
            <button
              onClick={() => setFilterStatus('active')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'active'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Active ({activeCount})
            </button>
            <button
              onClick={() => setFilterStatus('sold')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'sold'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Sold ({soldCount})
            </button>
            <button
              onClick={() => setFilterStatus('upcoming')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'upcoming'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Upcoming ({upcomingCount})
            </button>
          </div>
        </div>

        {/* Franchise Slots */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSlots.map((slot) => (
            <div
              key={slot.id}
              className={`bg-white rounded-lg shadow-md overflow-hidden ${
                slot.status === 'active' ? 'ring-2 ring-primary-500' : ''
              }`}
            >
              <div className={`h-2 ${
                slot.status === 'sold' ? 'bg-green-500' :
                slot.status === 'active' ? 'bg-primary-500' :
                'bg-gray-400'
              }`} />
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{slot.name}</h3>
                    <p className="text-gray-600 text-sm">{slot.location}</p>
                  </div>
                  {slot.status === 'sold' && (
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  )}
                  {slot.status === 'active' && (
                    <AlertCircle className="h-6 w-6 text-primary-500 animate-pulse" />
                  )}
                </div>

                {slot.status === 'sold' && (
                  <div className="space-y-3">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="text-sm text-green-700 mb-1">Winning Bid</div>
                      <div className="text-2xl font-bold text-green-900">{slot.winningBid}</div>
                      <div className="text-sm text-green-600 mt-2">Sold to: {slot.bidder}</div>
                    </div>
                  </div>
                )}

                {slot.status === 'active' && (
                  <div className="space-y-3">
                    <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-primary-700">Current Bid</span>
                        <span className="text-xs bg-primary-200 text-primary-800 px-2 py-1 rounded">
                          {slot.bidders} bidders
                        </span>
                      </div>
                      <div className="text-2xl font-bold text-primary-900 mb-2">{slot.currentBid}</div>
                      <div className="text-sm text-primary-600">Minimum: {slot.minBid}</div>
                    </div>
                    <button className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                      Place Bid
                    </button>
                  </div>
                )}

                {slot.status === 'upcoming' && (
                  <div className="space-y-3">
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center space-x-2 text-gray-600 mb-2">
                        <Clock className="h-4 w-4" />
                        <span className="text-sm">Starts: {new Date(slot.startDate).toLocaleDateString()}</span>
                      </div>
                      <div className="text-sm text-gray-700 mb-1">Reserve Price</div>
                      <div className="text-xl font-bold text-gray-900">{slot.reservePrice}</div>
                    </div>
                    <button className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold cursor-not-allowed" disabled>
                      Auction Not Started
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Integration Note */}
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Auction Platform Integration</h3>
          <p className="text-blue-800 mb-4">
            This page is designed to integrate with your external auction platform. 
            Connect your bidding system API to display real-time auction data, accept bids, 
            and manage the auction process.
          </p>
          <div className="text-sm text-blue-700">
            <strong>Integration Points:</strong>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Real-time bid updates</li>
              <li>Bid submission handling</li>
              <li>Auction status synchronization</li>
              <li>Payment processing integration</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

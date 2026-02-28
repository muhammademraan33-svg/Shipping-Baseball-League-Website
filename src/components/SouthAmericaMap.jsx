import { useState } from 'react'
import { MapPin } from 'lucide-react'

const teamData = {
  // Central America
  'Honduras-Nicaragua': { teams: 2, x: 15, y: 25 },
  'Costa Rica': { teams: 2, x: 12, y: 30 },
  
  // South America - North
  'Colombia': { teams: 4, x: 25, y: 20 },
  'Ecuador': { teams: 1, x: 20, y: 30 },
  'Peru': { teams: 2, x: 22, y: 45 },
  'Guyana': { teams: 2, x: 35, y: 25 },
  
  // South America - Central
  'Bolivia-North': { teams: 1, x: 28, y: 50 },
  'Bolivia-Central': { teams: 2, x: 30, y: 55 },
  'Chile': { teams: 2, x: 18, y: 60 },
  'Paraguay': { teams: 2, x: 32, y: 62 },
  'Argentina-North': { teams: 2, x: 30, y: 68 },
  'Argentina-Central': { teams: 2, x: 28, y: 72 },
  
  // Brazil
  'Brazil-West': { teams: 4, x: 40, y: 45 },
  'Brazil-Central': { teams: 6, x: 42, y: 55 },
  'Brazil-Southwest': { teams: 1, x: 38, y: 65 },
}

export default function SouthAmericaMap({ onRegionClick }) {
  const [hoveredRegion, setHoveredRegion] = useState(null)

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-6">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">League Coverage Map</h2>
        <p className="text-gray-600">Click on regions to view team details</p>
      </div>
      
      <div className="relative w-full" style={{ minHeight: '600px' }}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Simplified South America outline */}
          <g className="text-gray-800">
            {/* Central America */}
            <path
              d="M 10 20 L 20 20 L 20 30 L 10 30 Z"
              fill="#d4a574"
              stroke="#8b7355"
              strokeWidth="0.5"
              className="hover:opacity-80 cursor-pointer transition-opacity"
            />
            
            {/* Colombia */}
            <path
              d="M 20 15 L 30 15 L 30 25 L 20 25 Z"
              fill="#4a90e2"
              stroke="#2c5aa0"
              strokeWidth="0.5"
              className="hover:opacity-80 cursor-pointer transition-opacity"
            />
            
            {/* Venezuela */}
            <path
              d="M 30 15 L 38 15 L 38 25 L 30 25 Z"
              fill="#f4a460"
              stroke="#cd853f"
              strokeWidth="0.5"
            />
            
            {/* Ecuador */}
            <path
              d="M 18 25 L 22 25 L 22 35 L 18 35 Z"
              fill="#90ee90"
              stroke="#6b8e6b"
              strokeWidth="0.5"
              className="hover:opacity-80 cursor-pointer transition-opacity"
            />
            
            {/* Peru */}
            <path
              d="M 20 35 L 28 35 L 28 50 L 20 50 Z"
              fill="#d2b48c"
              stroke="#8b7355"
              strokeWidth="0.5"
              className="hover:opacity-80 cursor-pointer transition-opacity"
            />
            
            {/* Bolivia */}
            <path
              d="M 28 45 L 35 45 L 35 60 L 28 60 Z"
              fill="#d4a574"
              stroke="#8b7355"
              strokeWidth="0.5"
              className="hover:opacity-80 cursor-pointer transition-opacity"
            />
            
            {/* Chile */}
            <path
              d="M 15 50 L 20 50 L 20 75 L 15 75 Z"
              fill="#8b4513"
              stroke="#654321"
              strokeWidth="0.5"
              className="hover:opacity-80 cursor-pointer transition-opacity"
            />
            
            {/* Paraguay */}
            <path
              d="M 30 58 L 36 58 L 36 68 L 30 68 Z"
              fill="#90ee90"
              stroke="#6b8e6b"
              strokeWidth="0.5"
              className="hover:opacity-80 cursor-pointer transition-opacity"
            />
            
            {/* Argentina */}
            <path
              d="M 25 60 L 35 60 L 35 85 L 25 85 Z"
              fill="#ffd700"
              stroke="#b8860b"
              strokeWidth="0.5"
              className="hover:opacity-80 cursor-pointer transition-opacity"
            />
            
            {/* Uruguay */}
            <path
              d="M 32 80 L 36 80 L 36 85 L 32 85 Z"
              fill="#d2b48c"
              stroke="#8b7355"
              strokeWidth="0.5"
            />
            
            {/* Brazil */}
            <path
              d="M 35 20 L 50 20 L 50 75 L 35 75 Z"
              fill="#ffd700"
              stroke="#b8860b"
              strokeWidth="0.5"
              className="hover:opacity-80 cursor-pointer transition-opacity"
            />
            
            {/* Guyana, Suriname, French Guiana */}
            <path
              d="M 35 15 L 42 15 L 42 25 L 35 25 Z"
              fill="#228b22"
              stroke="#006400"
              strokeWidth="0.5"
              className="hover:opacity-80 cursor-pointer transition-opacity"
            />
          </g>

          {/* Team count labels */}
          {Object.entries(teamData).map(([region, data]) => (
            <g
              key={region}
              onMouseEnter={() => setHoveredRegion(region)}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => onRegionClick && onRegionClick(region)}
              className="cursor-pointer"
            >
              <rect
                x={data.x - 3}
                y={data.y - 2}
                width="6"
                height="4"
                fill="#ffd700"
                stroke="#b8860b"
                strokeWidth="0.3"
                className="transition-all"
                style={{
                  opacity: hoveredRegion === region ? 1 : 0.9,
                  transform: hoveredRegion === region ? 'scale(1.2)' : 'scale(1)',
                }}
              />
              <text
                x={data.x}
                y={data.y + 1}
                textAnchor="middle"
                fontSize="2"
                fill="#000"
                fontWeight="bold"
                className="pointer-events-none"
              >
                {data.teams}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(teamData).map(([region, data]) => (
          <div
            key={region}
            onClick={() => onRegionClick && onRegionClick(region)}
            className="bg-gray-50 p-3 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 capitalize">
                {region.replace(/-/g, ' ')}
              </span>
              <div className="flex items-center space-x-1">
                <MapPin className="h-4 w-4 text-primary-600" />
                <span className="text-lg font-bold text-primary-600">{data.teams}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

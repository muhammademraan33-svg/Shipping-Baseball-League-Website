import { useState } from 'react'
import { Calendar, Search } from 'lucide-react'
import { format } from 'date-fns'

const categories = ['All', 'Announcements', 'Games', 'Teams', 'Players', 'Auction', 'General']

const newsArticles = [
  {
    id: 1,
    title: 'Inaugural Season Schedule Announced',
    excerpt: 'The complete schedule for the first Shipping Baseball League season has been released. Games will begin in March 2024, with teams competing across ports in South America.',
    content: 'The Shipping Baseball League is excited to announce the complete schedule for our inaugural season. Starting in March 2024, teams from shipping companies across South America will compete in a series of games as their vessels dock in various ports. The season will culminate in the first-ever Shipping World Series in September 2024.',
    date: '2024-01-15',
    category: 'Announcements',
    author: 'League Commissioner',
    image: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=800',
  },
  {
    id: 2,
    title: 'Franchise Auction Opens Next Week',
    excerpt: '15 franchise slots will be available for bidding starting Monday, January 22nd. Shipping companies interested in fielding a team should review the bidding rules.',
    content: 'The highly anticipated franchise auction will open on Monday, January 22nd, 2024. A total of 15 franchise slots are available for the inaugural season. Shipping companies of all sizes are encouraged to participate. Bidding will take place through our secure online platform, with detailed rules and procedures available on the auction page.',
    date: '2024-01-12',
    category: 'Auction',
    author: 'Auction Committee',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
  },
  {
    id: 3,
    title: 'First Teams Confirmed for South America',
    excerpt: 'Multiple shipping companies have confirmed participation, with teams forming in Colombia, Brazil, Argentina, and Chile.',
    content: 'We are thrilled to announce that several shipping companies have confirmed their participation in the Shipping Baseball League. Teams are already forming in key ports across South America, including major hubs in Colombia, Brazil, Argentina, and Chile. Each team will represent their shipping company and compete for the championship.',
    date: '2024-01-10',
    category: 'Teams',
    author: 'League Operations',
    image: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=800',
  },
  {
    id: 4,
    title: 'World Peace Through Baseball Initiative Launched',
    excerpt: 'The league announces its core mission: using baseball to bring together crews from different nations and promote international cooperation.',
    content: 'The Shipping Baseball League is proud to launch our "World Peace Through Baseball" initiative. This program aims to use the universal language of baseball to bring together crews from different nations, cultures, and backgrounds. Through friendly competition and sportsmanship, we believe baseball can bridge divides and promote understanding.',
    date: '2024-01-08',
    category: 'General',
    author: 'League Commissioner',
    image: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=800',
  },
  {
    id: 5,
    title: 'Player Registration Now Open',
    excerpt: 'Crew members from participating shipping companies can now register to play. All skill levels welcome.',
    content: 'Player registration for the Shipping Baseball League is now open! Crew members from participating shipping companies are invited to register, regardless of skill level. The league welcomes players of all backgrounds and experience levels. Registration forms are available on the Players page.',
    date: '2024-01-05',
    category: 'Players',
    author: 'Player Relations',
    image: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=800',
  },
  {
    id: 6,
    title: 'Port Facilities Confirmed for Games',
    excerpt: 'Multiple ports across South America have confirmed availability of baseball facilities for league games.',
    content: 'We are pleased to announce that port facilities across South America have confirmed their availability for Shipping Baseball League games. These facilities include both dedicated baseball fields and adaptable spaces that can be configured for games. The league is working closely with port authorities to ensure optimal playing conditions.',
    date: '2024-01-03',
    category: 'Games',
    author: 'Facilities Coordinator',
    image: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=800',
  },
]

export default function News() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredArticles = newsArticles.filter((article) => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">League News</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest news, announcements, and updates from the Shipping Baseball League
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search news articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* News Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden"
            >
              <div className="h-48 bg-gradient-to-br from-primary-400 to-primary-600 relative">
                <div className="absolute top-4 left-4">
                  <span className="bg-white text-primary-700 text-xs font-semibold px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <Calendar className="h-4 w-4 mr-2" />
                  {format(new Date(article.date), 'MMMM d, yyyy')}
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2 hover:text-primary-600 transition-colors cursor-pointer">
                  {article.title}
                </h2>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">By {article.author}</span>
                  <button className="text-primary-600 hover:text-primary-700 font-semibold text-sm">
                    Read More →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No articles found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}

import { useState } from 'react'
import { MessageSquare, User, Clock, TrendingUp, Plus, Search } from 'lucide-react'
import { format } from 'date-fns'

const forumCategories = [
  { id: 1, name: 'General Discussion', description: 'General league talk', threads: 45, posts: 234 },
  { id: 2, name: 'Game Discussion', description: 'Talk about games and scores', threads: 32, posts: 189 },
  { id: 3, name: 'Team Talk', description: 'Discuss your favorite teams', threads: 28, posts: 156 },
  { id: 4, name: 'Player Discussion', description: 'Player stats and highlights', threads: 21, posts: 98 },
  { id: 5, name: 'Auction & Franchises', description: 'Franchise auction discussions', threads: 15, posts: 67 },
]

const recentThreads = [
  {
    id: 1,
    title: 'Who will win the inaugural Shipping World Series?',
    author: 'BaseballFan2024',
    category: 'General Discussion',
    replies: 23,
    views: 456,
    lastPost: new Date(2024, 0, 15, 14, 30),
    isPinned: true,
  },
  {
    id: 2,
    title: 'Colombia Shipping looking strong this season',
    author: 'PortWatcher',
    category: 'Team Talk',
    replies: 15,
    views: 234,
    lastPost: new Date(2024, 0, 15, 12, 15),
    isPinned: false,
  },
  {
    id: 3,
    title: 'Best plays from last week\'s games',
    author: 'HighlightReel',
    category: 'Game Discussion',
    replies: 8,
    views: 189,
    lastPost: new Date(2024, 0, 15, 10, 45),
    isPinned: false,
  },
  {
    id: 4,
    title: 'Franchise auction tips for new bidders',
    author: 'AuctionExpert',
    category: 'Auction & Franchises',
    replies: 12,
    views: 312,
    lastPost: new Date(2024, 0, 14, 18, 20),
    isPinned: true,
  },
  {
    id: 5,
    title: 'Player of the Month nominations',
    author: 'StatsGuru',
    category: 'Player Discussion',
    replies: 19,
    views: 278,
    lastPost: new Date(2024, 0, 14, 16, 10),
    isPinned: false,
  },
]

export default function Forum() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredThreads = recentThreads.filter((thread) => {
    const matchesSearch = thread.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         thread.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || thread.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Fan Forum</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join discussions, share opinions, and connect with fellow Shipping Baseball League fans
          </p>
        </div>

        {/* Search and New Thread */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search forum threads..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <button className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center space-x-2">
              <Plus className="h-5 w-5" />
              <span>New Thread</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Categories</h2>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory('All')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === 'All'
                      ? 'bg-primary-100 text-primary-700 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  All Categories
                </button>
                {forumCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.name
                        ? 'bg-primary-100 text-primary-700 font-semibold'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="font-medium">{category.name}</div>
                    <div className="text-xs text-gray-500">
                      {category.threads} threads, {category.posts} posts
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Threads List */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Recent Threads</h2>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <TrendingUp className="h-4 w-4" />
                    <span>Sorted by activity</span>
                  </div>
                </div>
              </div>
              <div className="divide-y divide-gray-200">
                {filteredThreads.map((thread) => (
                  <div
                    key={thread.id}
                    className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                          <MessageSquare className="h-6 w-6 text-primary-600" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-2">
                          {thread.isPinned && (
                            <span className="text-xs font-semibold bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
                              PINNED
                            </span>
                          )}
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                            {thread.category}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-primary-600 transition-colors">
                          {thread.title}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <User className="h-4 w-4 mr-1" />
                            {thread.author}
                          </div>
                          <div className="flex items-center">
                            <MessageSquare className="h-4 w-4 mr-1" />
                            {thread.replies} replies
                          </div>
                          <div>{thread.views} views</div>
                        </div>
                      </div>
                      <div className="flex-shrink-0 text-right">
                        <div className="text-sm text-gray-600 mb-1">Last post</div>
                        <div className="flex items-center text-xs text-gray-500">
                          <Clock className="h-3 w-3 mr-1" />
                          {format(thread.lastPost, 'MMM d, h:mm a')}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Forum Rules */}
            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-2">Forum Guidelines</h3>
              <ul className="list-disc list-inside space-y-1 text-blue-800 text-sm">
                <li>Be respectful to all members</li>
                <li>Keep discussions relevant to the Shipping Baseball League</li>
                <li>No spam or advertising</li>
                <li>Moderators reserve the right to remove inappropriate content</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

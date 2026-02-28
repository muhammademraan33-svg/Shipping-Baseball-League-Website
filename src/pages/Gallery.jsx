import { useState } from 'react'
import { Camera, Video, Filter, X } from 'lucide-react'

const galleryItems = [
  {
    id: 1,
    type: 'photo',
    title: 'Opening Day Celebration',
    category: 'Games',
    thumbnail: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=400',
    date: '2024-03-01',
  },
  {
    id: 2,
    type: 'video',
    title: 'Home Run Highlights',
    category: 'Highlights',
    thumbnail: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=400',
    date: '2024-03-05',
  },
  {
    id: 3,
    type: 'photo',
    title: 'Team Practice Session',
    category: 'Teams',
    thumbnail: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=400',
    date: '2024-03-08',
  },
  {
    id: 4,
    type: 'photo',
    title: 'Port View from Stadium',
    category: 'Venues',
    thumbnail: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=400',
    date: '2024-03-10',
  },
  {
    id: 5,
    type: 'video',
    title: 'Championship Game Recap',
    category: 'Games',
    thumbnail: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=400',
    date: '2024-03-12',
  },
  {
    id: 6,
    type: 'photo',
    title: 'Player Autograph Session',
    category: 'Events',
    thumbnail: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=400',
    date: '2024-03-15',
  },
  {
    id: 7,
    type: 'photo',
    title: 'Fans in the Stands',
    category: 'Fans',
    thumbnail: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=400',
    date: '2024-03-18',
  },
  {
    id: 8,
    type: 'video',
    title: 'Best Catches of the Season',
    category: 'Highlights',
    thumbnail: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=400',
    date: '2024-03-20',
  },
  {
    id: 9,
    type: 'photo',
    title: 'Award Ceremony',
    category: 'Events',
    thumbnail: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=400',
    date: '2024-03-22',
  },
]

const categories = ['All', 'Games', 'Highlights', 'Teams', 'Venues', 'Events', 'Fans']

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedItem, setSelectedItem] = useState(null)
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'

  const filteredItems = galleryItems.filter((item) => {
    return selectedCategory === 'All' || item.category === selectedCategory
  })

  const openLightbox = (item) => {
    setSelectedItem(item)
  }

  const closeLightbox = () => {
    setSelectedItem(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Photo & Video Gallery</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Browse photos and videos from games, events, and league activities
          </p>
        </div>

        {/* Filters and View Toggle */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center space-x-4 flex-1">
              <Filter className="h-5 w-5 text-gray-400" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  viewMode === 'list'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                List
              </button>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => openLightbox(item)}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    {item.type === 'video' ? (
                      <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
                        <Video className="h-3 w-3" />
                        <span>Video</span>
                      </div>
                    ) : (
                      <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
                        <Camera className="h-3 w-3" />
                        <span>Photo</span>
                      </div>
                    )}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                    <p className="text-white/80 text-sm">{item.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Gallery List */}
        {viewMode === 'list' && (
          <div className="space-y-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => openLightbox(item)}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group flex"
              >
                <div className="relative w-48 h-32 flex-shrink-0 overflow-hidden">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2">
                    {item.type === 'video' ? (
                      <Video className="h-5 w-5 text-white" />
                    ) : (
                      <Camera className="h-5 w-5 text-white" />
                    )}
                  </div>
                </div>
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                        {item.title}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span className="bg-gray-100 px-3 py-1 rounded-full">{item.category}</span>
                        <span>{new Date(item.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredItems.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-500 text-lg">No items found in this category.</p>
          </div>
        )}

        {/* Lightbox Modal */}
        {selectedItem && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <div className="relative max-w-4xl w-full">
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
              >
                <X className="h-8 w-8" />
              </button>
              <div className="bg-white rounded-lg overflow-hidden">
                <div className="relative h-96">
                  <img
                    src={selectedItem.thumbnail}
                    alt={selectedItem.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-2">
                    {selectedItem.type === 'video' ? (
                      <Video className="h-5 w-5 text-red-500" />
                    ) : (
                      <Camera className="h-5 w-5 text-blue-500" />
                    )}
                    <span className="text-sm text-gray-600">{selectedItem.category}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedItem.title}</h2>
                  <p className="text-gray-600">{new Date(selectedItem.date).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

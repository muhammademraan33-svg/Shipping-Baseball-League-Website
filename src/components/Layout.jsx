import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Circle, Globe } from 'lucide-react'

export default function Layout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'News', href: '/news' },
    { name: 'Schedule', href: '/schedule' },
    { name: 'Scores', href: '/scores' },
    { name: 'Teams', href: '/teams' },
    { name: 'Players', href: '/players' },
    { name: 'Live Feed', href: '/live' },
    { name: 'Forum', href: '/forum' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Auction', href: '/auction' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-3">
              <Circle className="h-8 w-8 text-primary-600" fill="currentColor" />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-gray-900">Shipping Baseball</span>
                <span className="text-xs text-gray-600">World Peace Through Baseball</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:items-center lg:space-x-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-4 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                    isActive(item.href)
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          )}
        </nav>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <Circle className="h-8 w-8 text-primary-400" fill="currentColor" />
                <span className="text-xl font-bold">Shipping Baseball League</span>
              </div>
              <p className="text-gray-400 mb-4">
                Promoting world peace through the universal language of baseball. 
                Shipping companies compete port to port in our semi-pro league.
              </p>
              <div className="flex items-center space-x-2 text-gray-400">
                <Globe className="h-5 w-5" />
                <span>shippingbaseball.com</span>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/news" className="text-gray-400 hover:text-white transition">News</Link></li>
                <li><Link to="/schedule" className="text-gray-400 hover:text-white transition">Schedule</Link></li>
                <li><Link to="/scores" className="text-gray-400 hover:text-white transition">Scores</Link></li>
                <li><Link to="/teams" className="text-gray-400 hover:text-white transition">Teams</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Connect</h3>
              <ul className="space-y-2">
                <li><Link to="/forum" className="text-gray-400 hover:text-white transition">Forum</Link></li>
                <li><Link to="/gallery" className="text-gray-400 hover:text-white transition">Gallery</Link></li>
                <li><Link to="/live" className="text-gray-400 hover:text-white transition">Live Feed</Link></li>
                <li><Link to="/auction" className="text-gray-400 hover:text-white transition">Franchise Auction</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Shipping Baseball League. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

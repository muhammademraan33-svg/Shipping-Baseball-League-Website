import { Link } from 'react-router-dom'
import { Calendar, Trophy, Users, Newspaper, Camera, MessageSquare, Gavel, TrendingUp } from 'lucide-react'
import SouthAmericaMap from '../components/SouthAmericaMap'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  const handleRegionClick = (region) => {
    navigate('/teams', { state: { filter: region } })
  }

  const features = [
    {
      icon: Newspaper,
      title: 'Latest News',
      description: 'Stay updated with league news, game recaps, and team updates',
      link: '/news',
      color: 'bg-blue-500',
    },
    {
      icon: Calendar,
      title: 'Game Schedule',
      description: 'View upcoming games and plan your port visits',
      link: '/schedule',
      color: 'bg-green-500',
    },
    {
      icon: Trophy,
      title: 'Live Scores',
      description: 'Real-time scores and game statistics',
      link: '/scores',
      color: 'bg-yellow-500',
    },
    {
      icon: Users,
      title: 'Teams & Players',
      description: 'Explore teams and player profiles',
      link: '/teams',
      color: 'bg-purple-500',
    },
    {
      icon: TrendingUp,
      title: 'Live Feed',
      description: 'Real-time game updates and play-by-play',
      link: '/live',
      color: 'bg-red-500',
    },
    {
      icon: MessageSquare,
      title: 'Fan Forum',
      description: 'Join discussions with fellow fans',
      link: '/forum',
      color: 'bg-indigo-500',
    },
    {
      icon: Camera,
      title: 'Gallery',
      description: 'Photos and videos from games',
      link: '/gallery',
      color: 'bg-pink-500',
    },
    {
      icon: Gavel,
      title: 'Franchise Auction',
      description: 'Bid on one of 15 inaugural franchise slots',
      link: '/auction',
      color: 'bg-orange-500',
    },
  ]

  const latestNews = [
    {
      id: 1,
      title: 'Inaugural Season Schedule Announced',
      excerpt: 'The complete schedule for the first Shipping Baseball League season has been released...',
      date: '2024-01-15',
      category: 'Announcements',
    },
    {
      id: 2,
      title: 'Franchise Auction Opens Next Week',
      excerpt: '15 franchise slots will be available for bidding starting Monday...',
      date: '2024-01-12',
      category: 'Auction',
    },
    {
      id: 3,
      title: 'First Teams Confirmed for South America',
      excerpt: 'Multiple shipping companies have confirmed participation...',
      date: '2024-01-10',
      category: 'Teams',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Shipping Baseball League
            </h1>
            <p className="text-2xl md:text-3xl mb-4 font-light">
              World Peace Through Baseball
            </p>
            <p className="text-xl md:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto">
              Shipping companies compete port to port in our semi-pro league. 
              Follow the action as crews battle it out on the diamond.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/schedule"
                className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors shadow-lg"
              >
                View Schedule
              </Link>
              <Link
                to="/auction"
                className="bg-primary-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-400 transition-colors border-2 border-white"
              >
                Join the Auction
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* League Map */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SouthAmericaMap onRegionClick={handleRegionClick} />
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Explore the League</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to follow the Shipping Baseball League
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Link
                  key={feature.title}
                  to={feature.link}
                  className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 hover:border-primary-300"
                >
                  <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {feature.description}
                  </p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest News</h2>
              <p className="text-xl text-gray-600">Stay up to date with league happenings</p>
            </div>
            <Link
              to="/news"
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestNews.map((article) => (
              <Link
                key={article.id}
                to={`/news#${article.id}`}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6"
              >
                <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  {article.category}
                </span>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-primary-600 transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {article.excerpt}
                </p>
                <p className="text-sm text-gray-500">
                  {new Date(article.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Join the League?</h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            The inaugural Shipping World Series is coming. Bid on a franchise slot and be part of history.
          </p>
          <Link
            to="/auction"
            className="inline-block bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors shadow-lg"
          >
            View Auction Details
          </Link>
        </div>
      </section>
    </div>
  )
}

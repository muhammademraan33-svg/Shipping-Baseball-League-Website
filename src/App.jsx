import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary'
import Layout from './components/Layout'
import Home from './pages/Home'
import News from './pages/News'
import Schedule from './pages/Schedule'
import Scores from './pages/Scores'
import Teams from './pages/Teams'
import TeamDetail from './pages/TeamDetail'
import Players from './pages/Players'
import PlayerDetail from './pages/PlayerDetail'
import LiveFeed from './pages/LiveFeed'
import Forum from './pages/Forum'
import Gallery from './pages/Gallery'
import Auction from './pages/Auction'

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/news" element={<News />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/scores" element={<Scores />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/teams/:id" element={<TeamDetail />} />
            <Route path="/players" element={<Players />} />
            <Route path="/players/:id" element={<PlayerDetail />} />
            <Route path="/live" element={<LiveFeed />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/auction" element={<Auction />} />
          </Routes>
        </Layout>
      </Router>
    </ErrorBoundary>
  )
}

export default App

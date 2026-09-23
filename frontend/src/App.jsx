import { useEffect, useState } from 'react'
import './App.css'

const features = [
  'Campus Events',
  'Clubs & Activities',
  'Student Community',
  'Announcements',
]

function App() {
  const [dashboard, setDashboard] = useState(null)
  const [selectedTab, setSelectedTab] = useState('events')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadDashboard() {
      try {
        const response = await fetch('http://localhost:5000/api/dashboard')

        if (!response.ok) {
          throw new Error('Failed to load dashboard data')
        }

        const result = await response.json()
        setDashboard(result)
      } catch (err) {
        setError('Unable to reach the backend API.')
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [])

  const items = selectedTab === 'events' ? dashboard?.events ?? [] : dashboard?.clubs ?? []

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <nav className="topbar">
          <div className="brand">
            <span className="brand-mark">C</span>
            CampusConnect
          </div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow">Student life, simplified</p>
            <h1>One place for everything happening on campus.</h1>
            <p className="subtitle">
              Discover events, connect with clubs, and stay updated with everything
              your college community has to offer.
            </p>
            <div className="cta-row">
              <button type="button" className="primary-btn" onClick={() => setSelectedTab('events')}>
                Explore Events
              </button>
              <button type="button" className="secondary-btn" onClick={() => setSelectedTab('clubs')}>
                Join Clubs
              </button>
            </div>
          </div>

          <div className="hero-card">
            <div className="mini-header">
              <span className="dot green"></span>
              <span>Live Campus Feed</span>
            </div>
            <ul>
              {features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="features" className="stats-grid">
        {dashboard ? (
          <>
            <article>
              <strong>{dashboard.stats.events}+</strong>
              <span>Events this month</span>
            </article>
            <article>
              <strong>{dashboard.stats.clubs}</strong>
              <span>Active clubs</span>
            </article>
            <article>
              <strong>{dashboard.stats.rating}</strong>
              <span>Student satisfaction</span>
            </article>
          </>
        ) : (
          <article className="loading-state">
            <strong>{loading ? 'Loading...' : 'Unavailable'}</strong>
            <span>{error || 'Fetching dashboard data'}</span>
          </article>
        )}
      </section>

      <section className="data-panel">
        <div className="panel-header">
          <h2>{selectedTab === 'events' ? 'Upcoming Events' : 'Featured Clubs'}</h2>
          <div className="toggle-row">
            <button
              type="button"
              className={selectedTab === 'events' ? 'tab active' : 'tab'}
              onClick={() => setSelectedTab('events')}
            >
              Events
            </button>
            <button
              type="button"
              className={selectedTab === 'clubs' ? 'tab active' : 'tab'}
              onClick={() => setSelectedTab('clubs')}
            >
              Clubs
            </button>
          </div>
        </div>

        {loading ? (
          <p className="status-text">Loading latest campus updates...</p>
        ) : error ? (
          <p className="status-text error">{error}</p>
        ) : (
          <div className="list-grid">
            {items.map((item) => (
              <article key={item.id} className="list-card">
                <span className="pill">{selectedTab === 'events' ? item.category : item.focus}</span>
                <h3>{selectedTab === 'events' ? item.title : item.name}</h3>
                <p>
                  {selectedTab === 'events'
                    ? `${item.date} • ${item.location}`
                    : `${item.members} members`}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default App

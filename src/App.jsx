import { useCallback, useEffect, useState } from 'react'
import BookingDialog from './components/BookingDialog.jsx'
import Hero from './components/Hero.jsx'
import MatchCard from './components/MatchCard.jsx'
import Navbar from './components/Navbar.jsx'
import { isSupabaseConfigured, supabase } from './supabase.js'
import './App.css'

function App() {
  const [matches, setMatches] = useState([])
  const [showAllMatches, setShowAllMatches] = useState(false)
  const [bookingMatchId, setBookingMatchId] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [toast, setToast] = useState(null)

  const refreshMatches = useCallback(async () => {
    if (!isSupabaseConfigured) return null

    try {
      const { data, error } = await supabase
        .from('matches')
        .select('*')
        .order('match_date', { ascending: true })
        .order('match_time', { ascending: true })

      if (error) {
        setErrorMessage(`Your booking was saved, but match availability could not be refreshed: ${error.message}`)
        return null
      }

      setMatches(data ?? [])
      setErrorMessage('')
      return data ?? []
    } catch (error) {
      setErrorMessage(`Your booking was saved, but match availability could not be refreshed: ${error instanceof Error ? error.message : String(error)}`)
      return null
    }
  }, [])

  useEffect(() => {
    let isMounted = true

    async function loadMatches() {
      if (!isSupabaseConfigured) {
        setErrorMessage('Supabase is not configured yet. Add your project URL and publishable key to .env.local, then restart the dev server.')
        setIsLoading(false)
        return
      }

      const refreshedMatches = await refreshMatches()
      if (isMounted && refreshedMatches === null) {
        setErrorMessage('Could not load matches. Check your Supabase configuration and database connection.')
      }
      if (isMounted) setIsLoading(false)
    }

    loadMatches()

    return () => {
      isMounted = false
    }
  }, [refreshMatches])

  useEffect(() => {
    if (!isSupabaseConfigured) return undefined

    const channel = supabase
      .channel('matches-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'matches' },
        () => {
          refreshMatches()
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [refreshMatches])

  useEffect(() => {
    if (!toast) return undefined

    const timeoutId = window.setTimeout(() => setToast(null), 5000)
    return () => window.clearTimeout(timeoutId)
  }, [toast])

  function showToast(type, message) {
    setToast({ type, message })
  }

  const visibleMatches = showAllMatches ? matches : matches.slice(0, 3)
  const bookingMatch = matches.find((match) => String(match.id) === String(bookingMatchId))

  return (
    <>
      <div className="announcement">
        <span className="announcement__dot" aria-hidden="true" />
        THE BIGGEST CRICKET FESTIVAL IS BACK
        <a href="#matches">Explore fixtures <span aria-hidden="true">→</span></a>
      </div>
      <Navbar />
      <main>
        <Hero />

        <section className="matches-section" id="matches">
          <div className="section-heading">
            <div>
              <p className="eyebrow">DON&apos;T MISS A MOMENT</p>
              <h2>Upcoming matches</h2>
              <p className="section-description">
                Pick your game. Feel the roar. Be there for every boundary.
              </p>
            </div>
            {!isLoading && !errorMessage && (
              <span className="fixture-count">{matches.length} available fixtures</span>
            )}
          </div>

          {isLoading && (
            <p className="matches-message" role="status">Loading matches…</p>
          )}

          {!isLoading && errorMessage && (
            <p className="matches-message matches-message--error" role="alert">
              {errorMessage}
            </p>
          )}

          {!isLoading && !errorMessage && matches.length === 0 && (
            <p className="matches-message">No matches are available right now. Please check back soon.</p>
          )}

          {!isLoading && !errorMessage && matches.length > 0 && (
            <>
              <div className="match-grid">
                {visibleMatches.map((match) => (
                  <MatchCard
                    key={match.id}
                    match={match}
                    onBook={setBookingMatchId}
                  />
                ))}
              </div>

              {matches.length > 3 && (
                <button
                  className="show-matches-button"
                  type="button"
                  onClick={() => setShowAllMatches((showingAll) => !showingAll)}
                  aria-expanded={showAllMatches}
                >
                  {showAllMatches ? 'Show featured matches' : 'View all matches'}
                  <span aria-hidden="true">{showAllMatches ? '↑' : '↓'}</span>
                </button>
              )}
            </>
          )}

          <p className="sample-note">
            Seat availability updates after each successful booking.
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#home"><span>IPL</span> MATCHDAY</a>
        <p>Made for the love of cricket.</p>
      </footer>

      {bookingMatch && (
        <BookingDialog
          key={bookingMatch.id}
          match={bookingMatch}
          matches={matches}
          onClose={() => setBookingMatchId(null)}
          onBooked={refreshMatches}
          onToast={showToast}
        />
      )}

      {toast && (
        <div className={`app-toast app-toast--${toast.type}`} role={toast.type === 'error' ? 'alert' : 'status'}>
          <span aria-hidden="true">{toast.type === 'success' ? '✓' : '!'}</span>
          {toast.message}
        </div>
      )}
    </>
  )
}

export default App

function getTeamCode(teamName) {
  const teamCodes = {
    'Chennai Super Kings': 'CSK',
    'Mumbai Indians': 'MI',
    'Royal Challengers Bengaluru': 'RCB',
    'Kolkata Knight Riders': 'KKR',
    'Rajasthan Royals': 'RR',
    'Sunrisers Hyderabad': 'SRH',
    'Delhi Capitals': 'DC',
    'Punjab Kings': 'PBKS',
    'Gujarat Titans': 'GT',
    'Lucknow Super Giants': 'LSG',
  }

  if (teamCodes[teamName]) return teamCodes[teamName]

  return teamName
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 3)
    .toUpperCase()
}

const teamColors = {
  'Chennai Super Kings': '#f5c400',
  'Mumbai Indians': '#1475cc',
  'Royal Challengers Bengaluru': '#d62828',
  'Kolkata Knight Riders': '#6127a8',
  'Rajasthan Royals': '#ed5ca8',
  'Sunrisers Hyderabad': '#ef7025',
  'Delhi Capitals': '#2676db',
  'Punjab Kings': '#d3313d',
  'Gujarat Titans': '#4b5c8c',
  'Lucknow Super Giants': '#1ca9a2',
}

function formatMatchDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)
}

function MatchCard({ match, onBook }) {

  return (
    <article className="match-card">
      <div className="match-card__topline">
        <span className="match-card__league">IPL · LEAGUE MATCH</span>
        <span className="match-card__number">#{String(match.id).padStart(2, '0')}</span>
      </div>

      <div className="match-teams">
        <div className="team">
          <span className="team__badge" style={{ '--team-color': teamColors[match.team1] ?? '#56627f' }}>
            {getTeamCode(match.team1)}
          </span>
          <span className="team__name">{match.team1}</span>
        </div>
        <span className="match-teams__versus">VS</span>
        <div className="team team--right">
          <span className="team__badge" style={{ '--team-color': teamColors[match.team2] ?? '#56627f' }}>
            {getTeamCode(match.team2)}
          </span>
          <span className="team__name">{match.team2}</span>
        </div>
      </div>

      <div className="match-card__details">
        <div className="match-detail">
          <span className="detail-icon" aria-hidden="true">◷</span>
          <span><strong>{formatMatchDate(match.match_date)}</strong><small>{match.match_time}</small></span>
        </div>
        <div className="match-detail match-detail--venue">
          <span className="detail-icon" aria-hidden="true">⌖</span>
          <span><strong>{match.venue}</strong><small>Match venue</small></span>
        </div>
      </div>

      <p className="match-card__availability">
        {formatPrice(match.ticket_price)} <span>per ticket</span>
        <span className="availability-separator" aria-hidden="true">·</span>
        {match.available_seats.toLocaleString('en-IN')} seats left
      </p>

      <button
        className="match-card__button"
        type="button"
        onClick={() => onBook(match.id)}
        disabled={match.available_seats === 0}
      >
        {match.available_seats > 0 ? 'Book tickets' : 'Sold out'}
        <span aria-hidden="true">{match.available_seats > 0 ? '→' : '–'}</span>
      </button>
    </article>
  )
}

export default MatchCard

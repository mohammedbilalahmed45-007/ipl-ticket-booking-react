import { useEffect, useRef, useState } from 'react'
import { supabase } from '../supabase.js'

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)
}

function BookingDialog({ match, matches, onClose, onBooked, onToast }) {
  const dialogRef = useRef(null)
  const [selectedMatchId, setSelectedMatchId] = useState(String(match.id))
  const [customerName, setCustomerName] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [ticketCount, setTicketCount] = useState('1')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [bookingId, setBookingId] = useState(null)
  const [confirmedBooking, setConfirmedBooking] = useState(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const selectedMatch = matches.find((item) => String(item.id) === selectedMatchId)
  const numberOfTickets = Number(ticketCount)
  const totalAmount = selectedMatch && Number.isSafeInteger(numberOfTickets) && numberOfTickets > 0
    ? selectedMatch.ticket_price * numberOfTickets
    : 0

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')

    const quantity = Number(ticketCount)
    if (!selectedMatch) {
      setErrorMessage('Please select a match.')
      return
    }
    if (!customerName.trim()) {
      setErrorMessage('Enter the customer name.')
      return
    }
    if (!customerEmail.trim()) {
      setErrorMessage('Enter the customer email address.')
      return
    }
    if (!customerPhone.trim()) {
      setErrorMessage('Enter the customer phone number.')
      return
    }
    if (!Number.isSafeInteger(quantity) || quantity <= 0) {
      setErrorMessage('Enter a whole number of tickets greater than zero.')
      return
    }
    if (quantity > selectedMatch.available_seats) {
      setErrorMessage(`Only ${selectedMatch.available_seats} seats are currently available.`)
      return
    }

    setIsSubmitting(true)
    try {
      const { data, error } = await supabase.rpc('book_tickets', {
        p_customer_name: customerName.trim(),
        p_customer_email: customerEmail.trim(),
        p_customer_phone: customerPhone.trim(),
        p_match_id: selectedMatch.id,
        p_tickets: quantity,
      })

      if (error) throw error

      setBookingId(data)
      const refreshedMatches = await onBooked()
      const updatedMatch = refreshedMatches?.find((item) => String(item.id) === String(selectedMatch.id))
      setConfirmedBooking({
        amount: totalAmount,
        availableSeats: updatedMatch?.available_seats ?? selectedMatch.available_seats - quantity,
      })
      onToast('success', `Booking confirmed for ${quantity} ticket${quantity === 1 ? '' : 's'}.`)
    } catch (error) {
      const message = `Booking could not be completed: ${error.message}`
      setErrorMessage(message)
      onToast('error', message)
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleCancel(event) {
    event.preventDefault()
    if (!isSubmitting) onClose()
  }

  return (
    <dialog
      className="booking-dialog"
      ref={dialogRef}
      aria-labelledby="booking-title"
      onCancel={handleCancel}
    >
      <div className="booking-dialog__header">
        <div>
          <p className="eyebrow">YOUR MATCHDAY STARTS HERE</p>
          <h2 id="booking-title">{bookingId ? 'Booking confirmed' : 'Book your tickets'}</h2>
        </div>
        <button className="booking-dialog__close" type="button" onClick={onClose} disabled={isSubmitting} aria-label="Close booking dialog">
          ×
        </button>
      </div>

      {bookingId ? (
        <div className="booking-success" role="status">
          <span className="booking-success__icon" aria-hidden="true">✓</span>
          <h3>You&apos;re going to the match!</h3>
          <p>Your booking has been saved. Booking reference: <strong>{bookingId}</strong></p>
          {confirmedBooking && (
            <p className="booking-confirmation-details">
              <strong>{formatPrice(confirmedBooking.amount)}</strong>
              <span>{confirmedBooking.availableSeats.toLocaleString('en-IN')} seats remain</span>
            </p>
          )}
          <button className="primary-button booking-submit" type="button" onClick={onClose}>Done</button>
        </div>
      ) : (
        <form className="booking-form" onSubmit={handleSubmit}>
          <label className="booking-field">
            <span>Select match</span>
            <select
              value={selectedMatchId}
              disabled={isSubmitting}
              onChange={(event) => {
                setSelectedMatchId(event.target.value)
                setErrorMessage('')
              }}
              required
            >
              {matches.map((item) => (
                <option key={item.id} value={item.id} disabled={item.available_seats === 0}>
                  {item.team1} vs {item.team2} · {new Date(`${item.match_date}T00:00:00`).toLocaleDateString('en-IN')}
                </option>
              ))}
            </select>
          </label>

          {selectedMatch && (
            <p className="booking-match-summary">
              {selectedMatch.venue} <span>·</span> {selectedMatch.available_seats.toLocaleString('en-IN')} seats available
            </p>
          )}

          <label className="booking-field">
            <span>Customer name</span>
            <input
              autoComplete="name"
              maxLength={100}
              disabled={isSubmitting}
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              required
            />
          </label>

          <label className="booking-field">
            <span>Email address</span>
            <input
              autoComplete="email"
              type="email"
              maxLength={254}
              disabled={isSubmitting}
              value={customerEmail}
              onChange={(event) => setCustomerEmail(event.target.value)}
              required
            />
          </label>

          <label className="booking-field">
            <span>Phone number</span>
            <input
              autoComplete="tel"
              type="tel"
              pattern="[0-9+(). -]{7,20}"
              title="Enter a phone number using 7 to 20 digits, spaces, or + ( ) . - characters."
              disabled={isSubmitting}
              value={customerPhone}
              onChange={(event) => setCustomerPhone(event.target.value)}
              required
            />
          </label>

          <label className="booking-field">
            <span>Number of tickets</span>
            <input
              type="number"
              min="1"
              max={selectedMatch?.available_seats ?? 1}
              step="1"
              disabled={isSubmitting}
              value={ticketCount}
              onChange={(event) => setTicketCount(event.target.value)}
              required
            />
          </label>

          <div className="booking-total">
            <span>{selectedMatch ? `${formatPrice(selectedMatch.ticket_price)} × ${numberOfTickets || 0}` : 'Total'}</span>
            <strong>{formatPrice(totalAmount)}</strong>
          </div>

          {errorMessage && <p className="booking-error" role="alert">{errorMessage}</p>}

          <button
            className="primary-button booking-submit"
            type="submit"
            disabled={isSubmitting || !selectedMatch || selectedMatch.available_seats === 0}
          >
            {isSubmitting ? 'Confirming booking…' : 'Confirm booking'}
            <span aria-hidden="true">→</span>
          </button>
          <p className="booking-note">Seat availability is verified again securely when you confirm.</p>
        </form>
      )}
    </dialog>
  )
}

export default BookingDialog

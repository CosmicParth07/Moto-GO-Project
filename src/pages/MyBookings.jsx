import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getStoredData, saveData } from '../utils'

function MyBookings({ user }) {
  const [bookings, setBookings] = useState(() => getStoredData('motogoBookings', []))

  useEffect(() => {
    saveData('motogoBookings', bookings)
  }, [bookings])

  function cancelBooking(id) {
    setBookings(bookings.filter((booking) => booking.id !== id))
  }

  return (
    <section className="page-section">
      <div className="page-heading"><p className="eyebrow">YOUR RIDES</p><h1>My bookings</h1><p>{user ? `Welcome, ${user.name}. Here are your saved bookings.` : 'Your bookings saved on this browser appear here.'}</p></div>
      {bookings.length ? <div className="booking-list">{bookings.map((booking) => <article className="booking-item" key={booking.id}><div><span className="bike-type">{booking.status}</span><h3>{booking.bikeName}</h3><p>{booking.pickup} to {booking.returnDate} · {booking.days} day(s)</p><p className="booking-payment-status">Payment: {booking.paymentStatus || 'Not recorded'}</p><strong>₹{booking.total}</strong></div><button className="cancel-btn" onClick={() => cancelBooking(booking.id)}>Cancel</button></article>)}</div> : <div className="empty-state"><h2>No bookings yet</h2><p>Choose a bike and make your first booking.</p><Link to="/bikes" className="btn-primary">Explore bikes</Link></div>}
    </section>
  )
}
export default MyBookings

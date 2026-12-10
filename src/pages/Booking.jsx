import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { bikes } from '../data'
import { getStoredData, saveData } from '../utils'

function Booking({ user }) {
  const { bikeId } = useParams()
  const navigate = useNavigate()
  const selectedBike = bikes.find((bike) => bike.id === Number(bikeId)) || bikes[0]
  const [name, setName] = useState(user?.name || '')
  const [phone, setPhone] = useState('')
  const [pickup, setPickup] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [message, setMessage] = useState('')

  const days = pickup && returnDate
    ? Math.max(0, Math.ceil((new Date(returnDate) - new Date(pickup)) / 86400000))
    : 0
  const total = days * selectedBike.price

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !phone.trim() || !pickup || !returnDate || days < 1) {
      setMessage('Please complete all fields and choose a return date at least one day after pickup.')
      return
    }
    if (!/^\d{10}$/.test(phone.trim())) {
      setMessage('Please enter a valid 10-digit phone number.')
      return
    }

    const pendingBooking = {
      id: Date.now(), bikeId: selectedBike.id, bikeName: selectedBike.name,
      bikeImage: selectedBike.image, name: name.trim(), phone: phone.trim(),
      pickup, returnDate, days, pricePerDay: selectedBike.price, total,
      status: 'Payment Pending', paymentStatus: 'Pending', createdAt: new Date().toISOString()
    }
    saveData('motogoPendingBooking', pendingBooking)
    navigate('/payment')
  }

  return (
    <section className="page-section">
      <div className="page-heading"><p className="eyebrow">RESERVE YOUR RIDE</p><h1>Book your bike</h1><p>Enter your details, review the total and continue to demo payment.</p></div>
      <div className="booking-layout">
        <form className="form-card" onSubmit={handleSubmit}>
          <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" /></label>
          <label>Phone number<input type="tel" inputMode="numeric" maxLength="10" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} placeholder="10-digit phone number" /></label>
          <div className="date-row">
            <label>Pickup date<input type="date" min={new Date().toISOString().split('T')[0]} value={pickup} onChange={(e) => { setPickup(e.target.value); if (returnDate && e.target.value >= returnDate) setReturnDate('') }} /></label>
            <label>Return date<input type="date" min={pickup || new Date().toISOString().split('T')[0]} value={returnDate} onChange={(e) => setReturnDate(e.target.value)} /></label>
          </div>
          <button className="btn-primary full-button" type="submit">Continue to Payment</button>
          {message && <p className="error-message">{message}</p>}
          <p className="demo-note">Demo project only. No real payment or money transfer takes place.</p>
        </form>
        <aside className="summary-card"><img src={selectedBike.image} alt={selectedBike.name} /><span className="bike-type">{selectedBike.type}</span><h2>{selectedBike.name}</h2><p>₹{selectedBike.price} per day</p><div className="summary-line"><span>Duration</span><strong>{days} day(s)</strong></div><div className="summary-total"><span>Estimated total</span><strong>₹{total}</strong></div></aside>
      </div>
    </section>
  )
}
export default Booking

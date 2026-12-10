import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getStoredData, saveData } from '../utils'

function Payment() {
  const navigate = useNavigate()
  const pendingBooking = getStoredData('motogoPendingBooking', null)
  const [method, setMethod] = useState('UPI')
  const [message, setMessage] = useState('')
  const [processing, setProcessing] = useState(false)

  if (!pendingBooking) {
    return (
      <section className="page-section">
        <div className="empty-state"><h2>No pending booking found</h2><p>Please select a bike and complete the booking form first.</p><Link to="/bikes" className="btn-primary">Explore bikes</Link></div>
      </section>
    )
  }

  function handleDemoPayment() {
    if (processing) return
    setProcessing(true)
    setMessage('')

    // Simulate a short payment process. This does not contact a bank or payment gateway.
    window.setTimeout(() => {
      const transactionId = `MOTO-DEMO-${Date.now()}`
      const paidBooking = {
        ...pendingBooking,
        status: 'Confirmed',
        paymentStatus: 'Paid (Demo)',
        paymentMethod: method,
        transactionId,
        paidAt: new Date().toISOString()
      }
      const bookings = getStoredData('motogoBookings', [])
      saveData('motogoBookings', [paidBooking, ...bookings.filter((item) => item.id !== paidBooking.id)])
      saveData('motogoLastReceipt', paidBooking)
      localStorage.removeItem('motogoPendingBooking')
      setProcessing(false)
      navigate('/payment-success')
    }, 900)
  }

  return (
    <section className="page-section">
      <div className="page-heading"><p className="eyebrow">DEMO CHECKOUT</p><h1>Complete your payment</h1><p>Choose a demo payment method to confirm your booking.</p></div>
      <div className="payment-layout">
        <div className="form-card">
          <div className="demo-banner"><strong>Demo payment mode</strong><span>No real money will be deducted. No bank or payment gateway is connected.</span></div>
          <h2 className="payment-subtitle">Select payment method</h2>
          <div className="payment-methods">
            <label className={method === 'UPI' ? 'payment-method selected' : 'payment-method'}><input type="radio" name="payment" value="UPI" checked={method === 'UPI'} onChange={(e) => setMethod(e.target.value)} /><span className="payment-symbol">UPI</span><span><strong>UPI Demo</strong><small>GPay / PhonePe style simulation</small></span></label>
            <label className={method === 'Card' ? 'payment-method selected' : 'payment-method'}><input type="radio" name="payment" value="Card" checked={method === 'Card'} onChange={(e) => setMethod(e.target.value)} /><span className="payment-symbol">CARD</span><span><strong>Card Demo</strong><small>Debit / credit card style simulation</small></span></label>
            <label className={method === 'Cash on Pickup' ? 'payment-method selected' : 'payment-method'}><input type="radio" name="payment" value="Cash on Pickup" checked={method === 'Cash on Pickup'} onChange={(e) => setMethod(e.target.value)} /><span className="payment-symbol">CASH</span><span><strong>Cash on Pickup</strong><small>Mark as paid for this project demo</small></span></label>
          </div>
          {message && <p className="error-message">{message}</p>}
          <button className="btn-primary full-button" onClick={handleDemoPayment} disabled={processing}>{processing ? 'Processing demo payment...' : `Pay ₹${pendingBooking.total} (Demo)`}</button>
          <p className="demo-note">This button only updates this project's LocalStorage. It does not process a real transaction.</p>
        </div>
        <aside className="summary-card payment-summary">
          {pendingBooking.bikeImage && <img src={pendingBooking.bikeImage} alt={pendingBooking.bikeName} />}
          <span className="bike-type">BOOKING SUMMARY</span><h2>{pendingBooking.bikeName}</h2>
          <div className="summary-line"><span>Customer</span><strong>{pendingBooking.name}</strong></div>
          <div className="summary-line"><span>Pickup</span><strong>{pendingBooking.pickup}</strong></div>
          <div className="summary-line"><span>Return</span><strong>{pendingBooking.returnDate}</strong></div>
          <div className="summary-line"><span>Duration</span><strong>{pendingBooking.days} day(s)</strong></div>
          <div className="summary-total"><span>Total to pay</span><strong>₹{pendingBooking.total}</strong></div>
          <Link to="/booking" className="text-link payment-back">Edit booking details</Link>
        </aside>
      </div>
    </section>
  )
}
export default Payment

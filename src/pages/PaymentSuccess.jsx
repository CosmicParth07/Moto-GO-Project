import { Link } from 'react-router-dom'
import { getStoredData } from '../utils'

function PaymentSuccess() {
  const receipt = getStoredData('motogoLastReceipt', null)

  if (!receipt) {
    return <section className="page-section"><div className="empty-state"><h2>No payment receipt found</h2><p>Complete a demo booking to see its confirmation here.</p><Link to="/bikes" className="btn-primary">Browse bikes</Link></div></section>
  }

  return (
    <section className="page-section">
      <div className="success-card">
        <div className="success-check">✓</div>
        <p className="eyebrow">MOTOGO BOOKING CONFIRMATION</p>
        <h1>Payment Successful!</h1>
        <p className="success-intro">Your demo payment is complete and your bike booking is confirmed.</p>
        <div className="receipt-box">
          <div className="receipt-row"><span>Booking ID</span><strong>#{receipt.id}</strong></div>
          <div className="receipt-row"><span>Bike</span><strong>{receipt.bikeName}</strong></div>
          <div className="receipt-row"><span>Customer</span><strong>{receipt.name}</strong></div>
          <div className="receipt-row"><span>Rental dates</span><strong>{receipt.pickup} to {receipt.returnDate}</strong></div>
          <div className="receipt-row"><span>Payment method</span><strong>{receipt.paymentMethod}</strong></div>
          <div className="receipt-row"><span>Transaction ID</span><strong className="transaction-id">{receipt.transactionId}</strong></div>
          <div className="receipt-row"><span>Payment status</span><strong className="paid-status">{receipt.paymentStatus}</strong></div>
          <div className="receipt-total"><span>Total paid (demo)</span><strong>₹{receipt.total}</strong></div>
        </div>
        <p className="demo-note">Demo receipt only. No real money was transferred.</p>
        <div className="success-actions"><Link to="/my-bookings" className="btn-primary">View My Bookings</Link><Link to="/bikes" className="btn-outline">Book Another Ride</Link></div>
      </div>
    </section>
  )
}
export default PaymentSuccess

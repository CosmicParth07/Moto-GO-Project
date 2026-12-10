import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import BikeCard from '../components/BikeCard'
import { bikes, featureList } from '../data'
import { loadBikes } from '../utils'

function Home({ user }) {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadBikes(bikes.slice(0, 3)).then((data) => {
      setFeatured(data)
      setLoading(false)
    })
  }, [])

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">SIMPLE • AFFORDABLE • EASY</p>
          {user && <p className="welcome">WELCOME BACK, {user.name.toUpperCase()}!</p>}
          <h1>Rent a Bike.<br />Ride the City.</h1>
          <p className="hero-description">Need a bike for college, a short trip or a weekend ride? Choose a bike, select your dates and start your ride.</p>
          <div className="hero-actions">
            <Link to="/bikes" className="btn-primary">Browse Bikes</Link>
            <Link to="/about" className="btn-outline">Learn More</Link>
          </div>
          <div className="hero-stats">
            <div><strong>06+</strong><span>Bike options</span></div>
            <div><strong>₹250</strong><span>Starting / day</span></div>
            <div><strong>Easy</strong><span>Booking process</span></div>
          </div>
        </div>
        <div className="hero-art">
  <div className="hero-art-label">YOUR NEXT RIDE STARTS HERE</div>
  <img src="/Images/bikerent.jpg" alt="MotoGO Sports Bike" />
  <div className="art-sticker">RIDE<br />MORE</div>
</div>
      </section>

      <section className="section">
        <div className="section-heading"><div><p className="eyebrow">WHY MOTOGO?</p><h2>Everything you need for an easy ride</h2></div><p>Simple choices. Clear prices. A smoother way to plan your ride.</p></div>
        <div className="feature-grid">
          {featureList.map((item) => <article className="feature-card" key={item.id}><div className="feature-number">{item.id}</div><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>
      </section>

      <section className="section featured-section">
        <div className="section-heading"><div><p className="eyebrow">PICK YOUR RIDE</p><h2>Popular bikes</h2></div><Link to="/bikes" className="text-link">View all bikes →</Link></div>
        {loading ? <p className="loading">Loading bikes...</p> : <div className="bike-grid">{featured.map((bike) => <BikeCard key={bike.id} bike={bike} />)}</div>}
      </section>

      <section className="steps-section">
        <div className="section-heading light-heading"><div><p className="eyebrow">HOW IT WORKS</p><h2>Three simple steps</h2></div><p>From choosing a bike to confirming your ride.</p></div>
        <div className="steps-grid">
          <div className="step-card"><span>01</span><h3>Select a bike</h3><p>Choose a bike that suits your journey.</p></div>
          <div className="step-card"><span>02</span><h3>Pick your dates</h3><p>Select pickup and return dates.</p></div>
          <div className="step-card"><span>03</span><h3>Confirm booking</h3><p>Review the total and save your booking.</p></div>
        </div>
      </section>
    </>
  )
}
export default Home

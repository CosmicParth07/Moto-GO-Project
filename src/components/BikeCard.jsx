import { Link } from 'react-router-dom'

function BikeCard({ bike }) {
  return (
    <article className="bike-card">
      <Link to={`/booking/${bike.id}`} className="bike-picture">
        <img src={bike.image} alt={bike.name} />
      </Link>
      <div className="bike-card-content">
        <span className="bike-type">{bike.type}</span>
        <h3>{bike.name}</h3>
        <p className="muted">{bike.fuel} · {bike.seats} seats</p>
        <p className="bike-price">₹{bike.price}<span> / day</span></p>
        <p className="bike-description">{bike.description}</p>
        <Link className="btn-primary full-button" to={`/booking/${bike.id}`}>Book this bike</Link>
      </div>
    </article>
  )
}
export default BikeCard

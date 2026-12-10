
import { useEffect, useRef, useState } from 'react'
import BikeCard from '../components/BikeCard'
import { bikes } from '../data'
import { loadBikes } from '../utils'

function Bikes() {
  const [bikeList, setBikeList] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [loading, setLoading] = useState(true)

  const searchRef = useRef(null)

  const categories = [
    'All',
    ...new Set(bikes.map((bike) => bike.type))
  ]

  useEffect(() => {
    loadBikes(bikes).then((data) => {
      setBikeList(data)
      setLoading(false)
    })
  }, [])

  const filteredBikes = bikeList.filter((bike) => {
    const matchesSearch = bike.name
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || bike.type === category

    return matchesSearch && matchesCategory
  })

  return (
    <section className="page-section">

      <div className="page-heading">
        <p className="eyebrow">FIND YOUR RIDE</p>
        <h1>Explore our bikes</h1>
        <p>
          Choose from our demo fleet and find a ride
          that fits your plan.
        </p>
      </div>

      <div className="bike-tools">

        <div className="search-box">
          <input
            ref={searchRef}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search bike name..."
          />

          <button onClick={() => searchRef.current.focus()}>
            Focus search
          </button>
        </div>

        <div className="filter-bar">
          {categories.map((type) => (
            <button
              key={type}
              className={
                category === type
                  ? 'filter-btn active'
                  : 'filter-btn'
              }
              onClick={() => setCategory(type)}
            >
              {type}
            </button>
          ))}
        </div>

      </div>

      {loading ? (
        <p className="loading">Loading available bikes...</p>
      ) : filteredBikes.length > 0 ? (

        <div className="bike-grid">
          {filteredBikes.map((bike) => (
            <BikeCard
              key={bike.id}
              bike={bike}
            />
          ))}
        </div>

      ) : (

        <div className="empty-state">
          <h3>No bikes found</h3>
          <p>Try another search or category.</p>

          <button
            className="btn-secondary"
            onClick={() => {
              setSearch('')
              setCategory('All')
            }}
          >
            Clear filters
          </button>
        </div>

      )}

    </section>
  )
}

export default Bikes

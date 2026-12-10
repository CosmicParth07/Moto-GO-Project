import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

function Navbar({ user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>Moto<span>GO</span></Link>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
      <nav className={menuOpen ? 'nav-links show' : 'nav-links'}>
        <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
        <NavLink to="/bikes" onClick={closeMenu}>Bikes</NavLink>
        <NavLink to="/booking" onClick={closeMenu}>Booking</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        {user ? (
          <>
            <NavLink to="/my-bookings" onClick={closeMenu}>My Bookings</NavLink>
            <button className="nav-logout" onClick={() => { onLogout(); closeMenu() }}>Logout</button>
          </>
        ) : <NavLink to="/login" onClick={closeMenu}>Login</NavLink>}
      </nav>
    </header>
  )
}

export default Navbar

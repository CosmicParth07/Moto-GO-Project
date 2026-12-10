import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Bikes from './pages/Bikes'
import Booking from './pages/Booking'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import MyBookings from './pages/MyBookings'
import Payment from './pages/Payment'
import PaymentSuccess from './pages/PaymentSuccess'
import { getStoredData } from './utils'

function App() {
  const [user, setUser] = useState(() => getStoredData('motogoCurrentUser', null))

  useEffect(() => {
    if (user) localStorage.setItem('motogoCurrentUser', JSON.stringify(user))
    else localStorage.removeItem('motogoCurrentUser')
  }, [user])

  function logout() {
    setUser(null)
  }

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={logout} />
      <main>
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/bikes" element={<Bikes />} />
          <Route path="/booking/:bikeId" element={<Booking user={user} />} />
          <Route path="/booking" element={<Booking user={user} />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login user={user} onLogin={setUser} />} />
          <Route path="/my-bookings" element={<MyBookings user={user} />} />
          <Route path="*" element={<Home user={user} />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App

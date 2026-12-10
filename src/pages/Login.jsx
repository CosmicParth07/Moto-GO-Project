import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getStoredData, saveData } from '../utils'

function Login({ user, onLogin }) {
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  function submit(e) {
    e.preventDefault()
    if (!email.trim() || !password.trim() || (mode === 'signup' && !name.trim())) {
      setMessage('Please fill in all required fields.')
      return
    }
    const users = getStoredData('motogoUsers', [])
    if (mode === 'signup') {
      if (users.some((item) => item.email === email)) {
        setMessage('An account with this email already exists.')
        return
      }
      const newUser = { name, email, password }
      saveData('motogoUsers', [...users, newUser])
      onLogin({ name, email })
    } else {
      const found = users.find((item) => item.email === email && item.password === password)
      if (!found) {
        setMessage('Account not found. Please sign up first or check your details.')
        return
      }
      onLogin({ name: found.name, email: found.email })
    }
    navigate('/')
  }

  return (
    <section className="page-section auth-section">
      <div className="page-heading"><p className="eyebrow">WELCOME TO MOTOGO</p><h1>{user ? `Hello, ${user.name}` : 'Your ride starts here'}</h1><p>{user ? 'You are currently logged in.' : 'Create an account or log in to see your welcome message.'}</p></div>
      {!user && <form className="form-card auth-card" onSubmit={submit}>
        <div className="auth-tabs"><button type="button" className={mode === 'login' ? 'auth-tab active' : 'auth-tab'} onClick={() => { setMode('login'); setMessage('') }}>Login</button><button type="button" className={mode === 'signup' ? 'auth-tab active' : 'auth-tab'} onClick={() => { setMode('signup'); setMessage('') }}>Sign Up</button></div>
        {mode === 'signup' && <label>Full name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" /></label>}
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" /></label>
        <button className="btn-primary full-button">{mode === 'login' ? 'Login' : 'Create Account'}</button>
        {message && <p className="error-message">{message}</p>}
        <p className="demo-note">College demo only: account details are stored locally in this browser. Do not use a real password.</p>
      </form>}
    </section>
  )
}
export default Login

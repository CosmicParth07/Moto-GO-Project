import { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('Please complete every field.')
      return
    }
    const messages = JSON.parse(localStorage.getItem('motogoMessages') || '[]')
    localStorage.setItem('motogoMessages', JSON.stringify([{ ...form, id: Date.now() }, ...messages]))
    setStatus('Thank you! Your message has been saved in this browser.')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section className="page-section">
      <div className="page-heading"><p className="eyebrow">GET IN TOUCH</p><h1>Contact us</h1><p>Have a question about the demo? Send us a message.</p></div>
      <div className="contact-layout">
        <div className="contact-info"><h2>We would love to hear from you.</h2><p><strong>Email</strong><br />hello@motogo.example</p><p><strong>Project</strong><br />Student bike rental website</p><p className="demo-note">This is a front-end college project. Messages are saved locally and are not sent to a real inbox.</p></div>
        <form className="form-card" onSubmit={handleSubmit}>
          <label>Your name<input name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" /></label>
          <label>Email address<input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter your email" /></label>
          <label>Message<textarea name="message" rows="5" value={form.message} onChange={handleChange} placeholder="Write your message..." /></label>
          <button className="btn-primary full-button">Send Message</button>
          {status && <p className={status.startsWith('Thank') ? 'success-message' : 'error-message'}>{status}</p>}
        </form>
      </div>
    </section>
  )
}
export default Contact

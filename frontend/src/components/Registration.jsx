import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import axios from 'axios'

export default function RegistrationModal({ isOpen, onClose }) {
  const modalRef = useRef(null)
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', age: '', experience: 'beginner', interest: 'pistol', message: ''
  })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      gsap.fromTo('.modal-overlay',
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      )
      gsap.fromTo('.modal-box',
        { y: 40, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.4, delay: 0.1, ease: 'power3.out' }
      )
    } else {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const handleChange = e => {
    setFormData(p => ({ ...p, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')
    try {
      await axios.post('/api/register', formData)
      setStatus('success')
    } catch (err) {
      setErrorMsg(err.response?.data?.detail || 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  const handleClose = () => {
    gsap.to('.modal-overlay', {
      opacity: 0, duration: 0.25, ease: 'power2.in',
      onComplete: () => { onClose(); setStatus('idle'); setFormData({ name:'',email:'',phone:'',age:'',experience:'beginner',interest:'pistol',message:'' }) }
    })
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && handleClose()}>
      <div className="modal-box" ref={modalRef}>
        <button className="modal-close" onClick={handleClose}>✕</button>

        {status === 'success' ? (
          <div className="form-success">
            <div className="success-icon">🎯</div>
            <h3>REGISTRATION RECEIVED</h3>
            <p>We've sent a confirmation to <strong>{formData.email}</strong>.<br />
            Visit us at our range to complete your enrollment.</p>
            <div style={{ marginTop: '2rem' }}>
              <button className="btn-primary" onClick={handleClose}>Close</button>
            </div>
          </div>
        ) : (
          <>
            <div className="section-label" style={{ marginBottom: '0.75rem' }}>Enrollment Form</div>
            <h2 className="modal-title">Join The Academy</h2>
            <p className="modal-sub">
              Fill in your details — we'll send a confirmation email and our team will reach out to schedule your visit.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input className="form-input" name="name" value={formData.name}
                    onChange={handleChange} placeholder="Your full name" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Age *</label>
                  <input className="form-input" name="age" value={formData.age} type="number"
                    onChange={handleChange} placeholder="Your age" min="14" max="80" required />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input className="form-input" name="email" value={formData.email} type="email"
                  onChange={handleChange} placeholder="you@example.com" required />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number *</label>
                <input className="form-input" name="phone" value={formData.phone}
                  onChange={handleChange} placeholder="+91 98765 43210" required />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Experience Level</label>
                  <select className="form-select" name="experience" value={formData.experience} onChange={handleChange}>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                    <option value="competitive">Competitive</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Primary Interest</label>
                  <select className="form-select" name="interest" value={formData.interest} onChange={handleChange}>
                    <option value="pistol">Pistol Shooting</option>
                    <option value="rifle">Rifle Shooting</option>
                    <option value="shotgun">Shotgun / Trap</option>
                    <option value="sniper">Precision Rifle</option>
                    <option value="general">General Training</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Message (Optional)</label>
                <textarea className="form-input" name="message" value={formData.message}
                  onChange={handleChange} placeholder="Any questions or special requirements..."
                  rows={3} style={{ resize: 'vertical' }} />
              </div>

              {status === 'error' && (
                <div style={{ background: 'rgba(204,44,44,0.12)', border: '1px solid rgba(204,44,44,0.4)', padding: '0.75rem 1rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '0.08em', color: '#ff6b6b' }}>
                  {errorMsg}
                </div>
              )}

              <button className="form-submit" type="submit" disabled={status === 'loading'}>
                {status === 'loading' ? 'Submitting...' : 'Submit Registration →'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

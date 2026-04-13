import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import RegisterBanner from './components/RegisterBanner'
import Weapons from './components/Weapons'
import Trainers from './components/Trainers'
import Owner from './components/Owner'
import RegistrationModal from './components/Registration'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const cursorRef = useRef(null)
  const cursorRingRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const ring = cursorRingRef.current
    let ringX = 0, ringY = 0

    const moveCursor = e => {
      gsap.set(cursor, { x: e.clientX, y: e.clientY })
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.18, ease: 'power2.out' })
    }

    const handleEnter = () => {
      cursor?.classList.add('hovered')
      gsap.to(ring, { scale: 1.5, borderColor: 'rgba(200,137,42,0.7)', duration: 0.2 })
    }
    const handleLeave = () => {
      cursor?.classList.remove('hovered')
      gsap.to(ring, { scale: 1, borderColor: 'rgba(200,137,42,0.4)', duration: 0.2 })
    }

    document.addEventListener('mousemove', moveCursor)

    const interactives = document.querySelectorAll('a, button, .weapon-card, .trainer-card')
    interactives.forEach(el => {
      el.addEventListener('mouseenter', handleEnter)
      el.addEventListener('mouseleave', handleLeave)
    })

    return () => {
      document.removeEventListener('mousemove', moveCursor)
    }
  }, [loading])

  return (
    <>
      <div className="cursor" ref={cursorRef}></div>
      <div className="cursor-ring" ref={cursorRingRef}></div>

      {loading && <Loader onComplete={() => setLoading(false)} />}

      {!loading && (
        <>
          <Navbar onRegisterClick={() => setModalOpen(true)} />
          <RegisterBanner onRegisterClick={() => setModalOpen(true)} />
          <Hero onRegisterClick={() => setModalOpen(true)} />
          <Weapons />
          <Trainers />
          <Owner onRegisterClick={() => setModalOpen(true)} />

          {/* Location / Contact */}
          <section style={{ padding: '5rem 0', background: 'var(--deep)', borderTop: '1px solid rgba(200,137,42,0.1)' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
              <div>
                <div className="section-label" style={{ marginBottom: '1.5rem' }}>Visit Us</div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,4vw,3.5rem)', letterSpacing: '0.04em', color: 'var(--white)', marginBottom: '1.5rem' }}>
                  Visit The Range
                </h2>
                <p style={{ color: 'var(--smoke)', fontSize: '0.95rem', lineHeight: '1.9', marginBottom: '2rem' }}>
                  Located on Circular Road near Goshala in Anand Pur, Pathankot — our facility offers
                  dedicated pistol and rifle ranges in a disciplined, focused training environment. Walk-ins welcome on weekends, weekday sessions by booking.
                </p>
                <div style={{ display: 'grid', gap: '1rem' }}>
                  {[
                    { label: 'Address', val: '7JMW+6CQ, Circular Road, near Goshala, Anand Pur, Pathankot, Punjab 145001' },
                    { label: 'Hours', val: 'Tue–Sun 7:00 AM – 8:00 PM · Mon Closed' },
                    { label: 'Phone', val: '+91 XXXXX XXXXX' },
                    { label: 'Email', val: 'info@sssapathankot.in' }
                  ].map(item => (
                    <div key={item.label} style={{ display: 'flex', gap: '1rem' }}>
                      <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--amber)', minWidth: '60px', paddingTop: '2px' }}>{item.label}</span>
                      <span style={{ color: 'var(--smoke)', fontSize: '0.9rem' }}>{item.val}</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: '2rem' }}>
                  <button className="btn-outline" onClick={() => setModalOpen(true)}>Book Your Visit</button>
                </div>
              </div>
              <div>
                {/* Map placeholder */}
                <div style={{
                  width: '100%', aspectRatio: '4/3',
                  background: 'var(--gunmetal)',
                  border: '1px solid rgba(200,137,42,0.15)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem',
                  position: 'relative', overflow: 'hidden'
                }}>
                  <svg viewBox="0 0 100 100" style={{ width: '80px', opacity: 0.25 }}>
                    <circle cx="50" cy="42" r="20" stroke="#c8892a" strokeWidth="2" fill="none"/>
                    <circle cx="50" cy="42" r="4" fill="#c8892a"/>
                    <path d="M 50 62 L 50 95" stroke="#c8892a" strokeWidth="2" strokeDasharray="3 3"/>
                  </svg>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                    Anand Pur · Pathankot, Punjab
                  </div>
                  <a
                    href="https://maps.google.com/?q=7JMW%2B6CQ+Pathankot+Punjab"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ fontSize: '0.75rem', cursor: 'none' }}
                  >
                    Open in Maps →
                  </a>
                </div>
              </div>
            </div>
          </section>

          <footer className="footer">
            <div className="footer-logo">SHIV <span>SHAKTI</span> SSSA</div>
            <div className="footer-text">© 2025 Shiv Shakti Shooting Academy · Pathankot, Punjab</div>
            <div className="footer-text">NRAI Affiliated · Est. 2018</div>
          </footer>

          <RegistrationModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
        </>
      )}
    </>
  )
}

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Hero({ onRegisterClick }) {
  const heroRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 })
    tl.fromTo('.hero-eyebrow', { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out' })
      .fromTo('.hero-title', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.2')
      .fromTo('.hero-subtitle', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .fromTo('.hero-stat', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.12, ease: 'power2.out' }, '-=0.3')
      .fromTo('.hero-actions', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.2')
      .fromTo('.hero-crosshair', { rotate: -15, opacity: 0, scale: 0.8 }, { rotate: 0, opacity: 0.12, scale: 1, duration: 1.2, ease: 'power2.out' }, 0.2)
      .fromTo('.hero-scroll-indicator', { opacity: 0 }, { opacity: 0.5, duration: 0.5 }, '-=0.3')

    // Subtle floating animation for crosshair
    gsap.to('.hero-crosshair', {
      y: -12,
      rotate: 3,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 1.5
    })
  }, [])

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-bg"></div>
      <div className="hero-grid"></div>

      {/* Decorative crosshair SVG */}
      <svg className="hero-crosshair" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="160" cy="160" r="158" stroke="#c8892a" strokeWidth="1"/>
        <circle cx="160" cy="160" r="120" stroke="#c8892a" strokeWidth="0.5"/>
        <circle cx="160" cy="160" r="60" stroke="#c8892a" strokeWidth="1"/>
        <circle cx="160" cy="160" r="6" fill="#c8892a"/>
        <line x1="0" y1="160" x2="100" y2="160" stroke="#c8892a" strokeWidth="1"/>
        <line x1="220" y1="160" x2="320" y2="160" stroke="#c8892a" strokeWidth="1"/>
        <line x1="160" y1="0" x2="160" y2="100" stroke="#c8892a" strokeWidth="1"/>
        <line x1="160" y1="220" x2="160" y2="320" stroke="#c8892a" strokeWidth="1"/>
        {/* Tick marks */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(angle => {
          const rad = (angle * Math.PI) / 180
          const r1 = 130, r2 = angle % 90 === 0 ? 145 : 138
          return (
            <line key={angle}
              x1={160 + r1 * Math.cos(rad)} y1={160 + r1 * Math.sin(rad)}
              x2={160 + r2 * Math.cos(rad)} y2={160 + r2 * Math.sin(rad)}
              stroke="#c8892a" strokeWidth={angle % 90 === 0 ? 1 : 0.5}
            />
          )
        })}
        <text x="170" y="48" fill="#c8892a" fontSize="8" fontFamily="Barlow Condensed" letterSpacing="2">N</text>
        <text x="170" y="278" fill="#c8892a" fontSize="8" fontFamily="Barlow Condensed" letterSpacing="2">S</text>
      </svg>

      <div className="container hero-content">
        <div className="hero-eyebrow section-label">Est. 2018 — Pathankot, Punjab</div>
        <h1 className="hero-title">
          Shiv Shakti<br />
          <span className="accent">Shooting</span>
          Academy
        </h1>
        <p className="hero-subtitle">
          Punjab's dedicated shooting academy. Olympic-grade range, expert coaching in Pistol & Rifle.
        </p>

        <div className="hero-stats">
          {[
            { num: 'SSSA', label: 'Since 2018' },
            { num: '2', label: 'Disciplines' },
            { num: 'Pathankot', label: 'Punjab' },
            { num: 'NRAI', label: 'Affiliated' },
          ].map(s => (
            <div key={s.label} className="hero-stat">
              <div className="hero-stat-num" style={{ fontSize: s.num.length > 4 ? '1.8rem' : '2.8rem' }}>{s.num}</div>
              <div className="hero-stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="hero-actions" style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={onRegisterClick}>Register Now</button>
          <a href="#trainer" className="btn-outline">Meet Our Trainer</a>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <div className="scroll-line"></div>
        <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--muted)' }}>Scroll</span>
      </div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

export default function Navbar({ onRegisterClick }) {
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 }
    )
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} ref={navRef}>
      <div className="nav-logo">SHIV <span>SHAKTI</span></div>
      <ul className="nav-links">
        <li><a href="#arsenal">Arsenal</a></li>
        <li><a href="#trainers">Trainers</a></li>
        <li><a href="#owner">Founder</a></li>
        <li><a href="#register">Location</a></li>
      </ul>
      <button className="nav-cta" onClick={onRegisterClick}>
        Enroll Now
      </button>
    </nav>
  )
}

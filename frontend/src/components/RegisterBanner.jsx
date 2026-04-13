import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function RegisterBanner({ onRegisterClick }) {
  useEffect(() => {
    gsap.fromTo('.register-banner',
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.6,
        scrollTrigger: { trigger: '.register-banner', start: 'top 90%' }
      }
    )
  }, [])

  return (
    <div className="register-banner" id="register">
      <div>
        <div className="register-banner-text">Ready to Begin Your Journey?</div>
        <div className="register-banner-sub">Register today — we'll email you next steps & schedule a range visit</div>
      </div>
      <button className="btn-primary" onClick={onRegisterClick}>
        Register for Academy →
      </button>
    </div>
  )
}

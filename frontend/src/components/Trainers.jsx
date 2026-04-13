import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Trainers() {
  useEffect(() => {
    gsap.fromTo('.trainer-solo-card',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '#trainers', start: 'top 70%' } }
    )
    gsap.fromTo('.trainer-stat-item',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: '#trainers', start: 'top 60%' } }
    )
  }, [])

  const achievements = [
    { icon: '🥇', label: 'State Pistol\nChampion' },
    { icon: '🏅', label: 'NRAI\nCertified' },
    { icon: '🎯', label: '500+\nStudents' },
    { icon: '📜', label: 'ISSF\nLevel 2' },
    { icon: '🔫', label: 'Pistol &\nRifle Expert' },
    { icon: '🏆', label: '10+ Years\nCoaching' },
  ]

  return (
    <section id="trainers" className="section-trainers">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>

          {/* Photo / avatar side */}
          <div className="trainer-solo-card" style={{ position: 'relative' }}>
            <div style={{
              width: '100%', aspectRatio: '3/4', maxWidth: '420px',
              background: 'linear-gradient(155deg, #3d1a00 0%, #1a0d00 35%, #060708 100%)',
              position: 'relative', overflow: 'hidden',
              border: '1px solid rgba(200,137,42,0.2)'
            }}>
              {/* Dot-grid pattern */}
              <svg style={{ position:'absolute',inset:0,width:'100%',height:'100%',opacity:0.1 }} viewBox="0 0 420 560" preserveAspectRatio="xMidYMid slice">
                {Array.from({length:16},(_,row) =>
                  Array.from({length:12},(_,col)=>(
                    <circle key={`${row}-${col}`} cx={18+col*36} cy={18+row*36} r="2.5" fill="#c8892a"/>
                  ))
                )}
              </svg>
              {/* Amber glow */}
              <div style={{ position:'absolute',top:'-40px',left:'-40px',width:'260px',height:'260px',
                background:'radial-gradient(circle,rgba(200,137,42,0.2) 0%,transparent 70%)',pointerEvents:'none' }}/>
              {/* Initials */}
              <div style={{ position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',zIndex:1 }}>
                <div style={{ fontFamily:'var(--font-display)',fontSize:'7rem',letterSpacing:'0.06em',lineHeight:1,
                  background:'linear-gradient(145deg,#c8892a 0%,rgba(200,137,42,0.3) 100%)',
                  WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent' }}>JS</div>
                <div style={{ fontFamily:'var(--font-heading)',fontSize:'0.65rem',letterSpacing:'0.45em',
                  textTransform:'uppercase',color:'rgba(200,137,42,0.4)',marginTop:'0.6rem' }}>HEAD COACH</div>
              </div>
              {/* Bottom bar */}
              <div style={{ position:'absolute',bottom:0,left:0,right:0,height:'3px',
                background:'linear-gradient(90deg,transparent,#c8892a 40%,#f0a830 60%,transparent)' }}/>
            </div>
            {/* Floating badge */}
            <div style={{ position:'absolute',bottom:'-1rem',right:'-1rem',
              background:'var(--amber)',color:'var(--black)',
              fontFamily:'var(--font-display)',fontSize:'1.1rem',letterSpacing:'0.1em',
              padding:'0.9rem 1.4rem',
              clipPath:'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)' }}>
              HEAD TRAINER
            </div>
          </div>

          {/* Info side */}
          <div>
            <div className="section-label" style={{ marginBottom:'1.5rem' }}>Your Coach</div>
            <h2 style={{ fontFamily:'var(--font-display)',fontSize:'clamp(2.8rem,5vw,4.5rem)',
              letterSpacing:'0.04em',color:'var(--white)',lineHeight:1,marginBottom:'0.5rem' }}>
              Jasveer Singh
            </h2>
            <div style={{ fontFamily:'var(--font-heading)',fontSize:'0.9rem',letterSpacing:'0.2em',
              textTransform:'uppercase',color:'var(--amber)',marginBottom:'2rem' }}>
              Founder &amp; Head Coach — Pistol &amp; Rifle
            </div>

            <p style={{ color:'var(--smoke)',fontSize:'0.95rem',lineHeight:'1.9',marginBottom:'1.25rem' }}>
              Jasveer Singh is both the founder of Shiv Shakti Shooting Academy and its lead instructor.
              His dual role means every student trains directly under the person who built the academy from the ground up —
              no outsourced coaching, no diluted attention.
            </p>
            <p style={{ color:'var(--smoke)',fontSize:'0.95rem',lineHeight:'1.9',marginBottom:'2rem' }}>
              Specializing in pistol and rifle disciplines, Jasveer brings a methodical approach to technique — breaking down each shooter's stance, grip, breath, and trigger mechanics with precision developed over a decade of competitive shooting and coaching.
            </p>

            {/* Achievements grid */}
            <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'1px',
              background:'rgba(200,137,42,0.1)',marginTop:'0.5rem' }}>
              {achievements.map(a => (
                <div key={a.label} className="trainer-stat-item"
                  style={{ background:'var(--deep)',padding:'1.1rem 0.75rem',textAlign:'center' }}>
                  <div style={{ fontSize:'1.35rem',marginBottom:'0.35rem' }}>{a.icon}</div>
                  <div style={{ fontFamily:'var(--font-heading)',fontSize:'0.65rem',letterSpacing:'0.12em',
                    textTransform:'uppercase',color:'var(--muted)',lineHeight:'1.5',
                    whiteSpace:'pre-line' }}>{a.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

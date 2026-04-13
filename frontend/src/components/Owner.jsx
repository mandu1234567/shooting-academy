import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Owner({ onRegisterClick }) {
  useEffect(() => {
    gsap.fromTo('.owner-photo-wrap',
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '#owner', start: 'top 70%' } }
    )
    gsap.fromTo('.owner-text-col > *',
      { x: 40, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '#owner', start: 'top 65%' } }
    )
  }, [])

  return (
    <section id="owner" className="section-owner">
      <div className="container">
        <div className="owner-layout">

          {/* Photo col */}
          <div className="owner-photo-wrap">
            <div className="owner-photo-frame">
              <div style={{
                width:'100%', maxWidth:'440px', aspectRatio:'3/4',
                background:'linear-gradient(170deg,#1a1200 0%,#0d0a00 35%,#060708 100%)',
                display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',
                position:'relative',overflow:'hidden'
              }}>
                {/* Amber radial glow */}
                <div style={{ position:'absolute',top:'-50px',right:'-50px',width:'290px',height:'290px',
                  background:'radial-gradient(circle,rgba(200,137,42,0.2) 0%,transparent 68%)',pointerEvents:'none' }}/>
                {/* Diagonal stripe background */}
                <svg style={{ position:'absolute',inset:0,width:'100%',height:'100%',opacity:0.055 }} viewBox="0 0 440 587" preserveAspectRatio="xMidYMid slice">
                  {Array.from({length:30},(_,i)=>(
                    <line key={i} x1={i*32-400} y1="0" x2={i*32+200} y2="587" stroke="#c8892a" strokeWidth="1"/>
                  ))}
                </svg>
                {/* Target rings */}
                <svg style={{ position:'absolute',width:'70%',height:'70%',opacity:0.1 }} viewBox="0 0 200 200">
                  {[88,68,48,28,12].map(r=>(
                    <circle key={r} cx="100" cy="100" r={r} stroke="#c8892a" strokeWidth={r===12?2:0.8} fill="none"/>
                  ))}
                  <circle cx="100" cy="100" r="4" fill="#c8892a"/>
                  <line x1="0"   y1="100" x2="82"  y2="100" stroke="#c8892a" strokeWidth="0.8"/>
                  <line x1="118" y1="100" x2="200" y2="100" stroke="#c8892a" strokeWidth="0.8"/>
                  <line x1="100" y1="0"   x2="100" y2="82"  stroke="#c8892a" strokeWidth="0.8"/>
                  <line x1="100" y1="118" x2="100" y2="200" stroke="#c8892a" strokeWidth="0.8"/>
                </svg>
                {/* JS monogram with gradient fill */}
                <div style={{ position:'relative',zIndex:1,textAlign:'center' }}>
                  <div style={{ fontFamily:'var(--font-display)',fontSize:'7.5rem',lineHeight:1,letterSpacing:'0.08em',
                    background:'linear-gradient(160deg,#c8892a 0%,rgba(200,137,42,0.3) 100%)',
                    WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent' }}>JS</div>
                  <div style={{ fontFamily:'var(--font-heading)',fontSize:'0.6rem',letterSpacing:'0.52em',
                    textTransform:'uppercase',color:'rgba(200,137,42,0.4)',marginTop:'0.5rem' }}>FOUNDER · SSSA</div>
                </div>
                {/* Bottom amber glow bar */}
                <div style={{ position:'absolute',bottom:0,left:0,right:0,height:'3px',
                  background:'linear-gradient(90deg,transparent,#c8892a 40%,#f0a830 60%,transparent)' }}/>
              </div>
            </div>
          </div>

          {/* Text col */}
          <div className="owner-text-col">
            <div className="owner-label section-label">Academy Founder</div>
            <h2 className="owner-name">Jasveer Singh</h2>
            <div className="owner-title">
              Founder · Head Coach · Pistol &amp; Rifle Specialist
            </div>

            <p className="owner-bio">
              Jasveer Singh founded Shiv Shakti Shooting Academy with one goal: to give serious
              shooters in the Punjab region access to professional-grade training and equipment without having
              to travel to distant metros. He identified Pathankot as an underserved but passionate shooting
              community and built SSSA from scratch.
            </p>
            <p className="owner-bio" style={{ marginTop:'-0.5rem' }}>
              As both founder and sole head coach, Jasveer personally trains every student who walks through
              the doors. His philosophy is simple: master the fundamentals completely before chasing competition
              scores. Every lesson at SSSA is rooted in that belief.
            </p>

            <div className="owner-quote">
              <p>"Discipline loads the gun. Consistency pulls the trigger. Everything else is noise."</p>
            </div>

            <div className="owner-medals">
              {[
                { icon:'🎯', label:'Pistol\nSpecialist' },
                { icon:'🏹', label:'Rifle\nSpecialist' },
                { icon:'📜', label:'NRAI\nCertified' },
                { icon:'🏆', label:'State-Level\nCompetitor' },
                { icon:'🏫', label:'Academy\nFounder' },
                { icon:'👥', label:'500+\nStudents' },
              ].map(m=>(
                <div className="medal-item" key={m.label}>
                  <div className="medal-icon">{m.icon}</div>
                  <div className="medal-label" style={{ whiteSpace:'pre-line' }}>{m.label}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop:'2.5rem' }}>
              <button className="btn-primary" onClick={onRegisterClick}>Train With Jasveer</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

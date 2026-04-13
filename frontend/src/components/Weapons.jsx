import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const weapons = [
  {
    category: 'Pistol',
    icon: '🔫',
    name: 'Air Pistol — 10m',
    desc: 'ISSF Olympic-spec Walther LP500 and Steyr LP10 air pistols. The foundational discipline for precision shooting — ideal for all ages and skill levels.',
    specs: [{ label: 'Caliber', value: '4.5mm' }, { label: 'Range', value: '10m' }, { label: 'Level', value: 'Olympic' }]
  },
  {
    category: 'Pistol',
    icon: '🎯',
    name: 'Sport Pistol — 25m',
    desc: 'Semi-automatic .22 LR pistols for rapid fire and precision events. Covers ISSF 25m Rapid Fire Pistol, Standard Pistol, and Free Pistol disciplines.',
    specs: [{ label: 'Caliber', value: '.22 LR' }, { label: 'Range', value: '25m' }, { label: 'Level', value: 'Advanced' }]
  },
  {
    category: 'Rifle',
    icon: '🏹',
    name: 'Air Rifle — 10m',
    desc: 'Feinwerkbau 800X and Walther LG400 precision air rifles. Olympic standard. Beginner-friendly while offering the depth for serious competitive development.',
    specs: [{ label: 'Caliber', value: '4.5mm' }, { label: 'Range', value: '10m' }, { label: 'Level', value: 'Olympic' }]
  },
  {
    category: 'Rifle',
    icon: '🔭',
    name: 'Small Bore — 50m',
    desc: 'Anschütz 1913 .22 LR in 3-position (prone, standing, kneeling) and prone events. The pinnacle of precision rifle technique — the choice of Olympic champions.',
    specs: [{ label: 'Caliber', value: '.22 LR' }, { label: 'Range', value: '50m' }, { label: 'Level', value: 'Elite' }]
  }
]

export default function Weapons() {
  useEffect(() => {
    gsap.fromTo('.weapon-card',
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '#arsenal', start: 'top 70%' } }
    )
    gsap.fromTo('#arsenal .section-header',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7,
        scrollTrigger: { trigger: '#arsenal', start: 'top 80%' } }
    )
  }, [])

  return (
    <section id="arsenal" className="section-weapons">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Our Arsenal</div>
          <h2 className="section-title">Pistol &amp;<br />Rifle.</h2>
          <p style={{ color: 'var(--smoke)', maxWidth: '520px', marginTop: '1.25rem', fontSize: '0.95rem', lineHeight: '1.8' }}>
            We focus on two disciplines and we do them to the highest standard. Whether you're picking up a gun for the first time or chasing a national qualification, our ranges and equipment are ready.
          </p>
        </div>

        <div className="weapons-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px,1fr))' }}>
          {weapons.map(w => (
            <div className="weapon-card" key={w.name}>
              <div className="weapon-category">{w.category}</div>
              <div className="weapon-icon">{w.icon}</div>
              <div className="weapon-name">{w.name}</div>
              <p className="weapon-desc">{w.desc}</p>
              <div className="weapon-specs">
                {w.specs.map(s => (
                  <div className="spec-item" key={s.label}>
                    <strong>{s.value}</strong>
                    {s.label}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

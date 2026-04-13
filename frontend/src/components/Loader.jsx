import { useEffect, useRef } from 'react'

export default function Loader({ onComplete }) {
  const canvasRef = useRef(null)
  const rafRef    = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')

    const setSize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    setSize()
    window.addEventListener('resize', setSize)

    const DURATION = 5500
    const start    = performance.now()

    const ease    = t => t < 0.5 ? 2*t*t : -1+(4-2*t)*t
    const easeOut = t => 1 - Math.pow(1-t, 3)
    const easeIn  = t => t * t * t
    const clamp   = (v,a=0,b=1) => Math.max(a,Math.min(b,v))
    const range   = (t,a,b) => clamp((t-a)/(b-a))

    // Seeded random for stable crack patterns
    const S = Array.from({length:90},(_,i) => Math.abs(Math.sin(i*127.1+311.7)*43758.5453) % 1)

    /* ─── PROFILE SHOOTER (side view) ─────────────────────────── */
    function drawProfile(ctx) {
      const A = '#c8892a', D = '#1a1200', B = '#d4a87a', H = '#2a2a1a'
      // Legs
      ctx.fillStyle = A
      ctx.fillRect(-18,0,14,82); ctx.fillRect(5,0,14,82)
      // Boots
      ctx.fillStyle = D
      ctx.fillRect(-23,66,19,18); ctx.fillRect(3,66,19,18)
      // Torso
      ctx.fillStyle = A
      ctx.fillRect(-21,-92,42,96)
      // Vest lines
      ctx.strokeStyle='rgba(0,0,0,0.3)'; ctx.lineWidth=2
      ctx.beginPath(); ctx.moveTo(-21,-58); ctx.lineTo(21,-58); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(-21,-28); ctx.lineTo(21,-28); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(0,-92);   ctx.lineTo(0,4);    ctx.stroke()
      // Neck
      ctx.fillStyle=B; ctx.fillRect(-8,-110,16,22)
      // Head
      ctx.fillStyle=B
      ctx.beginPath(); ctx.ellipse(2,-132,22,26,0,0,Math.PI*2); ctx.fill()
      // Helmet
      ctx.fillStyle=H
      ctx.beginPath(); ctx.ellipse(2,-140,25,18,0,Math.PI,Math.PI*2); ctx.fill()
      ctx.fillRect(-25,-142,52,14)
      // Back arm
      ctx.fillStyle=A; ctx.save(); ctx.translate(-12,-72); ctx.rotate(0.35)
      ctx.fillRect(0,-7,14,48); ctx.restore()
      // Front arm
      ctx.fillStyle=A; ctx.save(); ctx.translate(10,-78); ctx.rotate(-0.45)
      ctx.fillRect(0,-7,13,52); ctx.restore()
      // RIFLE - horizontal
      ctx.save(); ctx.translate(18,-74); ctx.rotate(-0.05)
      ctx.fillStyle='#111'; ctx.fillRect(-28,-8,38,16)
      ctx.fillStyle='#222'; ctx.fillRect(8,-9,52,17)
      ctx.fillStyle='#111'; ctx.fillRect(58,-5,92,9)
      // scope
      ctx.fillStyle='#333'; ctx.fillRect(14,-19,34,9)
      ctx.beginPath(); ctx.arc(16,-19,5,Math.PI,0); ctx.fill()
      ctx.beginPath(); ctx.arc(44,-19,5,Math.PI,0); ctx.fill()
      // muzzle
      ctx.fillStyle='#444'; ctx.fillRect(148,-7,11,13)
      // muzzle hole
      ctx.fillStyle='#000'
      ctx.beginPath(); ctx.arc(155,-1,3,0,Math.PI*2); ctx.fill()
      ctx.restore()
    }

    /* ─── FRONT SHOOTER (facing viewer, aiming) ───────────────── */
    function drawFront(ctx, aimT) {
      const A = '#c8892a', D = '#1a1200', B = '#d4a87a', H = '#2a2a1a'
      // Legs
      ctx.fillStyle=A; ctx.fillRect(-22,0,18,82); ctx.fillRect(5,0,18,82)
      ctx.fillStyle=D; ctx.fillRect(-26,66,22,18); ctx.fillRect(5,66,22,18)
      // Torso
      ctx.fillStyle=A; ctx.fillRect(-25,-92,50,96)
      ctx.strokeStyle='rgba(0,0,0,0.3)'; ctx.lineWidth=2
      ctx.beginPath(); ctx.moveTo(-25,-56); ctx.lineTo(25,-56); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(-25,-24); ctx.lineTo(25,-24); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(0,-92); ctx.lineTo(0,4); ctx.stroke()
      // Neck + head
      ctx.fillStyle=B; ctx.fillRect(-9,-110,18,22)
      ctx.beginPath(); ctx.ellipse(0,-132,24,27,0,0,Math.PI*2); ctx.fill()
      // Helmet
      ctx.fillStyle=H
      ctx.beginPath(); ctx.ellipse(0,-141,27,19,0,Math.PI,Math.PI*2); ctx.fill()
      ctx.fillRect(-27,-143,54,14)
      // Eyes - intense stare
      ctx.fillStyle='rgba(0,0,0,0.45)'
      ctx.fillRect(-15,-140,11,8); ctx.fillRect(4,-140,11,8)
      ctx.fillStyle=`rgba(200,137,42,${0.6+aimT*0.4})`
      ctx.beginPath(); ctx.arc(-9,-136,3,0,Math.PI*2); ctx.fill()
      ctx.beginPath(); ctx.arc(9,-136,3,0,Math.PI*2); ctx.fill()
      // Arms wide
      ctx.fillStyle=A
      ctx.save(); ctx.translate(-25,-74); ctx.rotate(0.32)
      ctx.fillRect(-44,-8,46,15); ctx.restore()
      ctx.save(); ctx.translate(25,-74); ctx.rotate(-0.32)
      ctx.fillRect(0,-8,44,15); ctx.restore()

      // RIFLE BARREL — foreshortened, gets bigger as they aim at you
      const d = 14 + aimT * 58
      // rifle body
      ctx.fillStyle='#1a1a1a'
      const bw = 22+aimT*10, bh = 20+aimT*12
      ctx.fillRect(-bw/2,-92-bh/2,bw,bh)
      // barrel ellipse (foreshortened tube)
      ctx.fillStyle='#111'
      ctx.beginPath(); ctx.ellipse(0,-90,d*0.44,d*0.28,0,0,Math.PI*2); ctx.fill()
      // dark bore (looking down the barrel — intimidating)
      ctx.fillStyle='#000'
      ctx.beginPath(); ctx.ellipse(0,-90,d*0.2,d*0.13,0,0,Math.PI*2); ctx.fill()
      // glint inside bore
      if (aimT>0.4) {
        ctx.fillStyle=`rgba(200,137,42,${(aimT-0.4)*0.7})`
        ctx.beginPath(); ctx.ellipse(-d*0.06,-90-d*0.04,d*0.06,d*0.04,0,0,Math.PI*2); ctx.fill()
      }
      // amber glow around barrel as it closes in on you
      if (aimT>0.3) {
        const g = ctx.createRadialGradient(0,-90,d*0.35,0,-90,d*1.8)
        g.addColorStop(0,`rgba(200,137,42,${(aimT-0.3)*0.3})`)
        g.addColorStop(1,'rgba(200,137,42,0)')
        ctx.fillStyle=g
        ctx.beginPath(); ctx.ellipse(0,-90,d*1.8,d*1.2,0,0,Math.PI*2); ctx.fill()
      }
    }

    /* ─── MUZZLE FLASH ─────────────────────────────────────────── */
    function drawFlash(ctx, cx, cy, W, H, intensity) {
      if (intensity<=0) return
      ctx.fillStyle=`rgba(255,235,160,${intensity*0.55})`
      ctx.fillRect(0,0,W,H)
      const g = ctx.createRadialGradient(cx,cy,0,cx,cy,240*intensity)
      g.addColorStop(0,`rgba(255,255,200,${intensity})`)
      g.addColorStop(0.15,`rgba(255,200,70,${intensity*0.9})`)
      g.addColorStop(0.5,`rgba(255,90,10,${intensity*0.4})`)
      g.addColorStop(1,'rgba(255,40,0,0)')
      ctx.fillStyle=g
      ctx.beginPath(); ctx.arc(cx,cy,280*intensity,0,Math.PI*2); ctx.fill()
      ctx.save(); ctx.translate(cx,cy)
      for (let i=0;i<18;i++) {
        const a=(i/18)*Math.PI*2
        const l=(45+S[i]*85)*intensity
        ctx.strokeStyle=`rgba(255,215,90,${intensity*0.8})`
        ctx.lineWidth=(1.5+S[i+18])*intensity*2
        ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(Math.cos(a)*l,Math.sin(a)*l); ctx.stroke()
      }
      ctx.restore()
    }

    /* ─── BULLET RUSH ──────────────────────────────────────────── */
    function drawBullet(ctx, W, H, p) {
      const cx=W/2, cy=H/2, r=easeIn(p)*Math.max(W,H)*0.88
      const g=ctx.createRadialGradient(cx,cy,0,cx,cy,r)
      g.addColorStop(0,`rgba(255,255,255,${1-p*0.3})`)
      g.addColorStop(0.18,`rgba(255,210,110,${0.9-p*0.25})`)
      g.addColorStop(0.55,`rgba(200,90,15,${0.5-p*0.15})`)
      g.addColorStop(1,'rgba(180,60,0,0)')
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(cx,cy,r+12,0,Math.PI*2); ctx.fill()
      ctx.save(); ctx.translate(cx,cy)
      for (let i=0;i<26;i++) {
        const a=(i/26)*Math.PI*2
        const ir=r*0.38, or=r*(0.72+S[i+30]*0.28)
        ctx.strokeStyle=`rgba(255,195,70,${Math.max(0,0.55-p*0.3)*Math.max(0,p-0.08)})`
        ctx.lineWidth=1.5
        ctx.beginPath(); ctx.moveTo(Math.cos(a)*ir,Math.sin(a)*ir)
        ctx.lineTo(Math.cos(a)*or,Math.sin(a)*or); ctx.stroke()
      }
      ctx.restore()
    }

    /* ─── BULLET HOLE + CRACKS ─────────────────────────────────── */
    function drawCrack(ctx, W, H, p) {
      const cx=W/2, cy=H/2, ep=ease(p)
      ctx.save(); ctx.translate(cx,cy)

      // 16 primary cracks
      for (let i=0;i<16;i++) {
        const ba=(i/16)*Math.PI*2+S[i]*0.5
        const tl=Math.max(W,H)*0.56*(0.45+S[i+16]*0.6)*Math.min(ep*2.4,1)
        ctx.strokeStyle=`rgba(210,150,55,${0.9*Math.min(ep*3.5,1)})`
        ctx.lineWidth=Math.max(0.5,2.2-ep*1.5)
        ctx.beginPath(); ctx.moveTo(0,0)
        let px=0,py=0
        for (let s=1;s<=7;s++) {
          const sf=s/7, jit=(S[i*4+s]-0.5)*26
          px=Math.cos(ba+jit*0.022)*tl*sf+(S[i+s*3]-0.5)*7
          py=Math.sin(ba+jit*0.022)*tl*sf+(S[i+s*3+1]-0.5)*7
          ctx.lineTo(px,py)
        }
        ctx.stroke()
        // branch cracks
        if (i%2===0&&ep>0.25) {
          const bx=Math.cos(ba)*tl*0.42, by=Math.sin(ba)*tl*0.42
          const ba2=ba+(S[i+48]-0.5)*1.9
          const bl=tl*0.24*Math.min((ep-0.25)*2.8,1)
          ctx.strokeStyle=`rgba(180,130,45,${0.55*Math.min(ep*3,1)})`
          ctx.lineWidth=0.9
          ctx.beginPath(); ctx.moveTo(bx,by)
          ctx.lineTo(bx+Math.cos(ba2)*bl,by+Math.sin(ba2)*bl); ctx.stroke()
        }
      }

      // Glass shards
      if (ep>0.35) {
        for (let i=0;i<14;i++) {
          const a=(i/14)*Math.PI*2+S[i+60]*0.9
          const d=32+S[i+50]*32, sz=7+S[i+40]*13
          ctx.save(); ctx.translate(Math.cos(a)*d,Math.sin(a)*d); ctx.rotate(S[i]*Math.PI*2)
          ctx.fillStyle=`rgba(170,120,40,${(ep-0.35)*0.8})`
          ctx.beginPath(); ctx.moveTo(0,-sz); ctx.lineTo(sz*0.6,sz*0.5); ctx.lineTo(-sz*0.6,sz*0.5)
          ctx.closePath(); ctx.fill(); ctx.restore()
        }
      }

      // Scorch ring
      const hr=8+ep*40
      const sg=ctx.createRadialGradient(0,0,hr*0.5,0,0,hr+55)
      sg.addColorStop(0,`rgba(255,170,40,${0.45*Math.min(ep*4,1)})`)
      sg.addColorStop(0.6,`rgba(160,70,8,${0.2*Math.min(ep*4,1)})`)
      sg.addColorStop(1,'rgba(0,0,0,0)')
      ctx.fillStyle=sg; ctx.beginPath(); ctx.arc(0,0,hr+55,0,Math.PI*2); ctx.fill()

      // Black hole
      ctx.fillStyle='#000'; ctx.beginPath(); ctx.arc(0,0,hr,0,Math.PI*2); ctx.fill()

      // Hot glowing edge
      const eg=ctx.createRadialGradient(0,0,hr-3,0,0,hr+6)
      eg.addColorStop(0,'rgba(0,0,0,1)')
      eg.addColorStop(0.5,`rgba(255,140,25,${0.9*Math.min(ep*6,1)})`)
      eg.addColorStop(1,'rgba(0,0,0,0)')
      ctx.fillStyle=eg; ctx.beginPath(); ctx.arc(0,0,hr+6,0,Math.PI*2); ctx.fill()

      ctx.restore()
    }

    /* ─── REVEAL ───────────────────────────────────────────────── */
    function drawReveal(ctx, W, H, p) {
      const cx=W/2, cy=H/2
      const r=easeOut(p)*Math.sqrt(cx*cx+cy*cy)*2.5
      ctx.save()
      ctx.fillStyle='#060708'
      ctx.beginPath(); ctx.rect(0,0,W,H)
      ctx.arc(cx,cy,r,0,Math.PI*2,true)
      ctx.fill()
      if (p<0.8) {
        ctx.strokeStyle=`rgba(200,137,42,${(1-p/0.8)*0.75})`
        ctx.lineWidth=4+(1-p)*10
        ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.stroke()
      }
      ctx.restore()
    }

    /* ─── BACKGROUND ───────────────────────────────────────────── */
    function drawBg(ctx, W, H) {
      ctx.fillStyle='#060708'; ctx.fillRect(0,0,W,H)
      ctx.strokeStyle='rgba(200,137,42,0.04)'; ctx.lineWidth=1
      for (let x=0;x<W;x+=55){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}
      for (let y=0;y<H;y+=55){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
      const v=ctx.createRadialGradient(W/2,H/2,H*0.22,W/2,H/2,H)
      v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(0,0,0,0.72)')
      ctx.fillStyle=v; ctx.fillRect(0,0,W,H)
    }

    /* ─── LOGO ─────────────────────────────────────────────────── */
    function drawLogo(ctx, W, H, alpha) {
      if (alpha<=0.01) return
      ctx.save(); ctx.globalAlpha=alpha; ctx.textAlign='center'
      ctx.font=`900 ${Math.min(W*0.14,108)}px Bebas Neue, sans-serif`
      ctx.fillStyle='rgba(200,137,42,0.06)'; ctx.fillText('SSSA',W/2,H/2+135)
      ctx.font=`bold ${Math.min(W*0.038,30)}px Bebas Neue, sans-serif`
      ctx.fillStyle='rgba(238,240,243,1)'; ctx.fillText('SHIV SHAKTI SHOOTING ACADEMY',W/2,H-85)
      ctx.font=`500 ${Math.min(W*0.016,13)}px Barlow Condensed, sans-serif`
      ctx.fillStyle='rgba(200,137,42,0.75)'
      ctx.fillText('S  S  S  A   ·   PATHANKOT, PUNJAB   ·   EST. 2018',W/2,H-55)
      ctx.restore()
    }

    /* ─── MAIN LOOP ────────────────────────────────────────────── */
    function frame(now) {
      const t = Math.min((now-start)/DURATION, 1)
      const W=canvas.width, H=canvas.height
      const cx=W/2, cy=H*0.47

      ctx.clearRect(0,0,W,H)

      const tFadeIn  = range(t, 0.00, 0.09)
      const tRotate  = range(t, 0.09, 0.38)
      const tAim     = range(t, 0.38, 0.60)
      const tShoot   = range(t, 0.60, 0.70)
      const tBullet  = range(t, 0.68, 0.80)
      const tImpact  = range(t, 0.78, 0.91)
      const tReveal  = range(t, 0.89, 1.00)

      const charAlpha = clamp(tFadeIn*8) * (1-clamp((tBullet-0.18)/0.65))

      if (tReveal<1) drawBg(ctx,W,H)

      // CHARACTER with 3D rotation trick
      if (charAlpha>0.01) {
        const rotP  = ease(tRotate)
        const aimP  = ease(tAim)
        const isFront = rotP>=0.5

        // scaleX creates the 3D rotation illusion
        let scaleX = rotP<0.5 ? 1-rotP*2 : (rotP-0.5)*2
        const lean  = aimP*20           // lean forward while aiming
        const zoom  = 1+aimP*0.13       // subtly grows as they close in

        ctx.save()
        ctx.globalAlpha=charAlpha
        ctx.translate(cx, cy+lean)
        ctx.scale(scaleX*zoom, zoom)
        if (!isFront) drawProfile(ctx)
        else          drawFront(ctx, aimP)
        ctx.restore()
      }

      // MUZZLE FLASH at barrel (above center)
      if (tShoot>0) {
        const flash = Math.sin(ease(tShoot)*Math.PI)*(1-ease(tShoot)*0.5)
        drawFlash(ctx, cx, cy-95, W, H, flash)
      }

      // BULLET RUSH
      if (tBullet>0) drawBullet(ctx, W, H, ease(tBullet))

      // IMPACT CRACKS
      if (tImpact>0 && tReveal<0.95) drawCrack(ctx, W, H, tImpact)

      // LOGO
      drawLogo(ctx, W, H, clamp(tFadeIn*6)*(1-clamp(tReveal*5)))

      // REVEAL
      if (tReveal>0) drawReveal(ctx, W, H, tReveal)

      if (t<1) rafRef.current=requestAnimationFrame(frame)
      else     onComplete()
    }

    rafRef.current = requestAnimationFrame(frame)

    return () => {
      window.removeEventListener('resize', setSize)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [onComplete])

  return (
    <canvas ref={canvasRef}
      style={{ position:'fixed', inset:0, zIndex:9999, display:'block', cursor:'none' }}
    />
  )
}

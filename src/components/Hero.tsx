import { useEffect, useRef } from 'react'
import { useMagnetic, useEntrance } from '../hooks/useMotion'
import { AnimatedWords } from './AnimatedWords'
import { Cloud, Sun } from './Illustrations'

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const ctaBtnRef = useMagnetic({ strength: 0.4, distance: 140 })
  const pillRef = useEntrance({ y: 16, blur: 6, delay: 80, duration: 800 })
  const ctaBoxRef = useEntrance({ y: 24, blur: 4, delay: 700, duration: 1000 })

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const sun = hero.querySelector('.sun') as HTMLElement
    const grain = hero.querySelector('.grain') as HTMLElement
    const clouds = hero.querySelectorAll<HTMLElement>('.cloud-layer')
    const inner = hero.querySelector('.hero-inner') as HTMLElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let mx = 0, my = 0, cmx = 0, cmy = 0
    let raf = 0, running = true
    const startTs = performance.now()

    const onMove = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect()
      mx = (e.clientX - r.left) / r.width - 0.5
      my = (e.clientY - r.top) / r.height - 0.5
    }

    const tick = (ts: number) => {
      if (!running) return
      cmx += (mx - cmx) * 0.08
      cmy += (my - cmy) * 0.08
      const sy = window.scrollY
      const t = ts - startTs

      if (sun) {
        let entrance = Math.min(1, Math.max(0, (t - 100) / 1400))
        const e = 1 - Math.pow(1 - entrance, 4)
        const opacity = reduced ? 1 : e
        const breathe = reduced ? 1 : (1 + Math.sin((t - 1500) / 1100) * 0.018 * Math.max(0, Math.min(1, (t - 1500) / 800)))
        const riseOffset = reduced ? 0 : (1 - e) * 50
        const parallaxX = cmx * 18
        const parallaxY = cmy * 10 + sy * 0.22 + riseOffset
        sun.style.transform = `translate(calc(-50% + ${parallaxX.toFixed(2)}px), calc(-50% + ${parallaxY.toFixed(2)}px)) scale(${breathe.toFixed(4)})`
        sun.style.opacity = String(opacity)
      }
      if (grain) grain.style.transform = `translate3d(${(cmx * 8).toFixed(2)}px, ${(sy * 0.06).toFixed(2)}px, 0)`
      clouds.forEach((c, i) => {
        const dx = (cmx * (40 - i * 8)).toFixed(2)
        const dy = (cmy * (16 - i * 3) + sy * (0.04 + i * 0.02)).toFixed(2)
        c.style.transform = `translate3d(${dx}px, ${dy}px, 0)`
      })
      if (inner) inner.style.transform = `translate3d(0, ${(sy * -0.08).toFixed(2)}px, 0)`

      if (t > 2200) {
        const r2 = hero.getBoundingClientRect()
        const dispP = Math.max(0, Math.min(1, -r2.top / Math.max(1, r2.height * 0.7)))
        const words = hero.querySelectorAll<HTMLSpanElement>('h1 .word')
        words.forEach((w, i) => {
          const dir = i % 2 === 0 ? -1 : 1
          const lateral = (i - words.length / 2) * 8 * dispP
          const drift = dir * 14 * dispP
          const opacity = Math.max(0, 1 - dispP * 1.4)
          const blur = dispP * 6
          w.style.transform = `translate(${lateral.toFixed(2)}px, ${drift.toFixed(2)}px)`
          w.style.opacity = String(opacity)
          w.style.filter = blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : ''
        })
      }
      raf = requestAnimationFrame(tick)
    }

    if (sun) { sun.style.opacity = reduced ? '1' : '0'; sun.style.transform = 'translate(-50%, calc(-50% + 50px))' }
    raf = requestAnimationFrame(tick)
    hero.addEventListener('mousemove', onMove)
    const safety = setTimeout(() => { if (sun) sun.style.opacity = '1' }, 2500)

    return () => { running = false; cancelAnimationFrame(raf); clearTimeout(safety); hero.removeEventListener('mousemove', onMove) }
  }, [])

  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="hero-sky" />
      <div className="grain" />
      <div className="cloud-layer" style={{ position: 'absolute', left: '-60px', bottom: '60px', zIndex: 1, pointerEvents: 'none' }}><div className="cloud-drift-1"><Cloud width={460} variant="warm" /></div></div>
      <div className="cloud-layer" style={{ position: 'absolute', right: '-30px', top: '210px', zIndex: 1, pointerEvents: 'none' }}><div className="cloud-drift-2"><Cloud width={380} variant="mixed" /></div></div>
      <div className="cloud-layer" style={{ position: 'absolute', left: '8%', top: '360px', zIndex: 1, pointerEvents: 'none', opacity: 0.7 }}><div className="cloud-drift-3"><Cloud width={240} variant="cool" /></div></div>
      <div className="cloud-layer" style={{ position: 'absolute', right: '6%', bottom: '-30px', zIndex: 1, pointerEvents: 'none', opacity: 0.65 }}><div className="cloud-drift-4"><Cloud width={300} variant="cool" /></div></div>
      <div className="sun" style={{ position: 'absolute', left: '50%', top: '56%', width: '560px', height: '560px', zIndex: 1, pointerEvents: 'none' }}><Sun size={560} /></div>
      <div className="hero-inner">
        <span className="pill" ref={pillRef}><span className="dot" />The AI Lab for Agency</span>
        <h1 className="display">
          <span className="l1"><AnimatedWords text="Agents that" base={250} stagger={90} y={36} blur={14} /></span>
          <span className="l2">
            <AnimatedWords text="begin" base={500} stagger={90} y={36} blur={14} />{' '}
            <span className="serif-italic" style={{ fontWeight: 400 }}><AnimatedWords text="on their own." base={620} stagger={90} y={36} blur={14} /></span>
          </span>
        </h1>
      </div>
      <div className="hero-cta" ref={ctaBoxRef}>
        <p>Proactive trains models on the continuous stream of human thought, so AI can <em className="serif-italic">initiate</em> — not just respond.</p>
        <button ref={ctaBtnRef} className="big-btn magnetic"><span className="mag-inner">Book a Demo <span className="arr">→</span></span></button>
      </div>
    </section>
  )
}

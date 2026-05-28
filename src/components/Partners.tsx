import { useCallback } from 'react'
import { useReveal, useSectionProgress } from '../hooks/useMotion'
import { ScrollChars } from './ScrollChars'

const partners = ['acuity', 'Linden Labs', 'PARSEC', 'Northrim', 'tessera', 'Halcyon', 'VANTA°', 'Meridian']

function MarqueeCell({ name, i }: { name: string; i: number }) {
  const mod = i % 6
  if (mod === 1) return <div className="marquee-cell" style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 30, letterSpacing: '-0.01em' }}>{name}</div>
  if (mod === 2) return <div className="marquee-cell" style={{ fontFamily: "'Geist Mono', monospace", letterSpacing: '0.2em', fontSize: 14, fontWeight: 500 }}>{name}</div>
  if (mod === 3) return <div className="marquee-cell" style={{ fontWeight: 600, letterSpacing: '-0.04em' }}>{name}</div>
  if (mod === 4) return <div className="marquee-cell" style={{ fontFamily: "'Bricolage Grotesque'", fontWeight: 500, fontSize: 24, fontStyle: 'italic' }}>{name}</div>
  if (mod === 0) return (
    <div className="marquee-cell">
      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#1d2336" /><circle cx="12" cy="12" r="4" fill="#f4e1be" /></svg>
        {name}
      </span>
    </div>
  )
  return (
    <div className="marquee-cell">
      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 L22 12 L12 22 L2 12 Z" fill="none" stroke="#1d2336" strokeWidth="2" /></svg>
        {name}
      </span>
    </div>
  )
}

export function Partners() {
  const headRef = useReveal({ y: 24, blur: 6, delay: 80 })
  const sectionCb = useCallback((p: number, el: HTMLElement) => {
    const track = el.querySelector<HTMLElement>('.marquee-track')
    if (track) track.style.setProperty('--scroll-shift', `${(p * -40).toFixed(2)}px`)
  }, [])
  const sectionRef = useSectionProgress(sectionCb)

  return (
    <section className="partners" ref={sectionRef}>
      <div ref={headRef}>
        <h2><ScrollChars text="Already proactive." stagger={28} y={28} blur={8} /></h2>
        <p className="sub">Teams building AI products that move first.</p>
      </div>
      <div className="marquee">
        <div className="marquee-track">
          {partners.map((p, i) => <MarqueeCell key={`a-${i}`} name={p} i={i} />)}
          {partners.map((p, i) => <MarqueeCell key={`b-${i}`} name={p} i={i} />)}
        </div>
      </div>
    </section>
  )
}

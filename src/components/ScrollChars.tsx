import { useEffect, useRef } from 'react'

export function ScrollChars({ text, stagger = 30, y = 30, blur = 10 }: {
  text: string; stagger?: number; y?: number; blur?: number
}) {
  const containerRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const chars = container.querySelectorAll<HTMLSpanElement>('.char')
    if (reduced) { chars.forEach(c => { c.style.opacity = '1'; c.style.transform = ''; c.style.filter = '' }); return }
    chars.forEach(c => { c.style.opacity = '0'; c.style.transform = `translateY(${y}px)`; c.style.filter = `blur(${blur}px)` })

    let raf = 0, running = true, triggeredOnce = false, startTs = 0

    const tick = (ts: number) => {
      if (!running) return
      const r = container.getBoundingClientRect()
      const vh = window.innerHeight

      if (!triggeredOnce && r.top < vh - 80 && r.bottom > 0) { triggeredOnce = true; startTs = ts }
      if (triggeredOnce) {
        const elapsed = ts - startTs
        let allDone = true
        chars.forEach((c, i) => {
          const d = i * stagger
          const t = Math.max(0, Math.min(1, (elapsed - d) / 800))
          const e = 1 - Math.pow(1 - t, 4)
          c.style.opacity = String(e)
          c.style.transform = `translateY(${y * (1 - e)}px)`
          c.style.filter = `blur(${blur * (1 - e)}px)`
          if (t < 1) allDone = false
        })
        if (allDone) { chars.forEach(c => { c.style.willChange = 'auto'; c.style.filter = ''; c.style.transform = '' }) }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const safety = setTimeout(() => { chars.forEach(c => { c.style.opacity = '1'; c.style.transform = ''; c.style.filter = '' }) }, 5000)
    return () => { running = false; cancelAnimationFrame(raf); clearTimeout(safety) }
  }, [])

  const words = text.split(' ')
  return (
    <span ref={containerRef}>
      {words.map((w, wi) => (
        <span key={wi}>
          <span style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
            {[...w].map((ch, ci) => <span key={ci} className="char">{ch}</span>)}
          </span>
          {wi < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  )
}

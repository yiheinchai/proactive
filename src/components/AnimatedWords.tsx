import { useEffect, useRef } from 'react'

export function AnimatedWords({ text, stagger = 70, base = 100, y = 24, blur = 8 }: {
  text: string; stagger?: number; base?: number; y?: number; blur?: number
}) {
  const containerRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const words = container.querySelectorAll<HTMLSpanElement>('.word')
    if (reduced) { words.forEach(w => { w.style.opacity = '1'; w.style.transform = ''; w.style.filter = '' }); return }
    words.forEach(w => { w.style.opacity = '0'; w.style.transform = `translateY(${y}px)`; w.style.filter = `blur(${blur}px)` })

    let raf = 0
    const startTs = performance.now()
    const duration = 900
    let running = true

    const tick = (ts: number) => {
      if (!running) return
      let allDone = true
      words.forEach((w, i) => {
        const delay = base + i * stagger
        const elapsed = ts - startTs - delay
        if (elapsed < 0) { allDone = false; return }
        const t = Math.min(1, elapsed / duration)
        const e = 1 - Math.pow(1 - t, 4)
        w.style.opacity = String(e)
        w.style.transform = `translateY(${y * (1 - e)}px)`
        w.style.filter = `blur(${blur * (1 - e)}px)`
        if (t < 1) allDone = false
      })
      if (!allDone) raf = requestAnimationFrame(tick)
      else words.forEach(w => { w.style.willChange = 'auto'; w.style.filter = ''; w.style.transform = '' })
    }
    raf = requestAnimationFrame(tick)

    const totalDuration = base + words.length * stagger + duration
    const safety = setTimeout(() => { words.forEach(w => { w.style.opacity = '1'; w.style.transform = ''; w.style.filter = '' }) }, totalDuration + 600)
    return () => { running = false; cancelAnimationFrame(raf); clearTimeout(safety) }
  }, [])

  const words = text.split(' ')
  return (
    <span ref={containerRef}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="word">{w}</span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  )
}

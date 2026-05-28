import { useEffect, useRef } from 'react'

export function useReveal({ y = 28, blur = 0, delay = 0, distance = 0.18 } = {}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.style.opacity = '0'
    el.style.transform = `translateY(${y}px)`
    if (blur) el.style.filter = `blur(${blur}px)`
    el.style.willChange = 'transform, opacity, filter'

    if (reduced) {
      el.style.opacity = '1'
      el.style.transform = 'none'
      if (blur) el.style.filter = 'none'
      return
    }

    let raf = 0
    let running = true
    let startTs = 0
    let triggered = false

    const inView = () => {
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      return r.top < vh - vh * distance && r.bottom > 0
    }

    const animate = (ts: number) => {
      if (!running) return
      if (!startTs) startTs = ts
      const t = Math.min(1, (ts - startTs - delay) / 900)
      if (t < 0) { raf = requestAnimationFrame(animate); return }
      const e = 1 - Math.pow(1 - t, 4)
      el.style.opacity = String(e)
      el.style.transform = `translateY(${y * (1 - e)}px)`
      if (blur) el.style.filter = `blur(${blur * (1 - e)}px)`
      if (t < 1) raf = requestAnimationFrame(animate)
      else el.style.willChange = 'auto'
    }

    const tick = () => {
      if (!running || triggered) return
      if (inView()) { triggered = true; startTs = 0; raf = requestAnimationFrame(animate) }
      else raf = requestAnimationFrame(tick)
    }
    tick()

    const safety = setTimeout(() => {
      if (!triggered) { triggered = true; startTs = 0; raf = requestAnimationFrame(animate) }
    }, 2500)

    return () => { running = false; cancelAnimationFrame(raf); clearTimeout(safety) }
  }, [])
  return ref
}

export function useMagnetic({ strength = 0.35, distance = 100 } = {}) {
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const inner = el.querySelector('.mag-inner') as HTMLElement || el
    let raf = 0
    let tx = 0, ty = 0, cx = 0, cy = 0

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      const d = Math.hypot(dx, dy)
      if (d < distance) { tx = dx * strength; ty = dy * strength }
      else { tx = 0; ty = 0 }
    }
    const onLeave = () => { tx = 0; ty = 0 }

    const tick = () => {
      cx += (tx - cx) * 0.18
      cy += (ty - cy) * 0.18
      el.style.transform = `translate(${cx.toFixed(2)}px, ${cy.toFixed(2)}px)`
      inner.style.transform = `translate(${(cx * 0.5).toFixed(2)}px, ${(cy * 0.5).toFixed(2)}px)`
      raf = requestAnimationFrame(tick)
    }
    tick()
    window.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])
  return ref
}

export function useTilt({ max = 6, scale = 1.02 } = {}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    let raf = 0
    let rx = 0, ry = 0, tx = 0, ty = 0, sc = 1, scTarget = 1

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      ry = px * max; rx = -py * max; scTarget = scale
    }
    const onLeave = () => { ry = 0; rx = 0; scTarget = 1 }
    const tick = () => {
      tx += (ry - tx) * 0.18; ty += (rx - ty) * 0.18; sc += (scTarget - sc) * 0.18
      el.style.transform = `perspective(900px) rotateX(${ty.toFixed(2)}deg) rotateY(${tx.toFixed(2)}deg) scale(${sc.toFixed(4)})`
      raf = requestAnimationFrame(tick)
    }
    tick()
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave); cancelAnimationFrame(raf) }
  }, [])
  return ref
}

export function useSpotlight() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--sx', `${((e.clientX - r.left) / r.width) * 100}%`)
      el.style.setProperty('--sy', `${((e.clientY - r.top) / r.height) * 100}%`)
      el.style.setProperty('--so', '1')
    }
    const onLeave = () => el.style.setProperty('--so', '0')
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave) }
  }, [])
  return ref
}

export function useCounter({ to = 18, prefix = '$', suffix = 'M', duration = 1800 } = {}) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) { el.textContent = `${prefix}${to}${suffix}`; return }
    let raf = 0, started = false, startTs = 0

    const animate = (ts: number) => {
      if (!startTs) startTs = ts
      const t = Math.min(1, (ts - startTs) / duration)
      const e = 1 - Math.pow(1 - t, 3)
      const val = to * e
      el.textContent = `${prefix}${val < 10 ? val.toFixed(1) : Math.round(val)}${suffix}`
      if (t < 1) raf = requestAnimationFrame(animate)
    }

    const tick = () => {
      if (started) return
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight - 60 && r.bottom > 0) { started = true; raf = requestAnimationFrame(animate) }
      else raf = requestAnimationFrame(tick)
    }
    el.textContent = `${prefix}0${suffix}`
    tick()
    setTimeout(() => { if (!started) { started = true; startTs = 0; raf = requestAnimationFrame(animate) } }, 3500)
    return () => cancelAnimationFrame(raf)
  }, [])
  return ref
}

export function useDocScroll() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const tick = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0
      el.style.setProperty('--sp', p.toFixed(4))
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(raf)
  }, [])
  return ref
}

export function useEntrance({ y = 24, blur = 0, opacity = 0, delay = 0, duration = 900 } = {}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const easeFn = (t: number) => 1 - Math.pow(1 - t, 4)

    if (reduced) { el.style.opacity = '1'; el.style.transform = ''; el.style.filter = ''; return }
    el.style.opacity = String(opacity)
    el.style.transform = `translateY(${y}px)`
    if (blur) el.style.filter = `blur(${blur}px)`
    el.style.willChange = 'transform, opacity, filter'

    let raf = 0, startTs = 0, running = true
    const animate = (ts: number) => {
      if (!running) return
      if (!startTs) startTs = ts
      const elapsed = ts - startTs - delay
      if (elapsed < 0) { raf = requestAnimationFrame(animate); return }
      const t = Math.min(1, elapsed / duration)
      const e = easeFn(t)
      el.style.opacity = String(opacity + (1 - opacity) * e)
      el.style.transform = `translateY(${y * (1 - e)}px)`
      if (blur) el.style.filter = `blur(${blur * (1 - e)}px)`
      if (t < 1) raf = requestAnimationFrame(animate)
      else { el.style.willChange = 'auto'; el.style.filter = ''; el.style.transform = '' }
    }
    raf = requestAnimationFrame(animate)
    const safety = setTimeout(() => { el.style.opacity = '1'; el.style.transform = ''; el.style.filter = '' }, Math.max(3000, delay + duration + 400))
    return () => { running = false; cancelAnimationFrame(raf); clearTimeout(safety) }
  }, [])
  return ref
}

export function useSectionProgress(map: (p: number, el: HTMLElement) => void) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0, running = true
    const tick = () => {
      if (!running) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const total = vh + r.height
      const past = vh - r.top
      const p = Math.max(0, Math.min(1, past / total))
      map(p, el)
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => { running = false; cancelAnimationFrame(raf) }
  }, [map])
  return ref
}

export function useFloat({ speed = 0.15 } = {}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0, running = true
    const tick = () => {
      if (!running) return
      const r = el.getBoundingClientRect()
      const center = r.top + r.height / 2 - window.innerHeight / 2
      el.style.transform = `translate3d(0, ${(-center * speed).toFixed(2)}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => { running = false; cancelAnimationFrame(raf) }
  }, [])
  return ref
}

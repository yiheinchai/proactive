import { useState, useCallback } from 'react'
import { useReveal, useSpotlight, useFloat, useSectionProgress } from '../hooks/useMotion'
import { ScrollChars } from './ScrollChars'
import { VisionOrb } from './Illustrations'

const steps = [
  { n: '01', h: 'Thought is the training signal.', p: 'Software has been trained on the artifacts of work — text, code, images. Proactive trains on the process of work: the inner monologue that produced it.' },
  { n: '02', h: 'Agents that develop intent.', p: 'Pattern-matching a request is not agency. We train models to form preferences, anticipate, and act between turns — the way a colleague does.' },
  { n: '03', h: 'Initiative that compounds.', p: 'Every observation tightens the loop. The model gets better not because it ships, but because it shipped — and learned from what happened next.' },
]

export function Vision() {
  const [active, setActive] = useState(2)
  const leftRef = useReveal({ y: 30, blur: 4, delay: 0 })
  const cardRef = useReveal({ y: 50, blur: 0, delay: 150 })
  const spotRef = useSpotlight()
  const orbRef = useFloat({ speed: 0.18 })

  const sectionCb = useCallback((p: number) => {
    const stepP = Math.max(0, Math.min(1, (p - 0.25) / 0.5))
    const idx = Math.min(2, Math.floor(stepP * 3))
    setActive(curr => curr === idx ? curr : idx)
  }, [])
  const sectionRef = useSectionProgress(sectionCb)

  return (
    <section className="vision" id="research" ref={sectionRef}>
      <div className="vision-grid">
        <div ref={leftRef}>
          <span className="eyebrow">The Vision</span>
          <h2><ScrollChars text="The next decade of AI is not assistants. It's colleagues." stagger={14} y={26} blur={8} /></h2>
          <p style={{ maxWidth: 380, marginTop: 20, color: 'rgba(29,35,54,0.7)', fontSize: 16, lineHeight: 1.55 }}>
            Today's models wait. Tomorrow's models <em className="serif-italic">notice</em>. We're building the infrastructure to make that real.
          </p>
        </div>
        <div className="vis-card spotlight" ref={(el) => { (cardRef as any).current = el; (spotRef as any).current = el }}>
          <div ref={orbRef} style={{ position: 'absolute', right: '-120px', top: '40px', width: 500, height: 500, pointerEvents: 'none', opacity: 0.85 }}>
            <VisionOrb size={500} />
          </div>
          {steps.map((s, idx) => (
            <div key={s.n} className={`vis-step ${active === idx ? '' : 'dim'}`} onMouseEnter={() => setActive(idx)} onClick={() => setActive(idx)} role="button" tabIndex={0} onKeyDown={e => e.key === 'Enter' && setActive(idx)}>
              <div className="vis-num">{s.n}</div>
              <div><h3 className="vis-h">{s.h}</h3><p className="vis-p">{s.p}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

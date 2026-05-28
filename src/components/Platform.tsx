import { useState, useCallback } from 'react'
import { useReveal, useTilt, useSectionProgress } from '../hooks/useMotion'
import { ScrollChars } from './ScrollChars'
import { StepIllustration } from './Illustrations'

const steps = [
  { label: 'Observe', kind: 'observe', h: 'Capture the stream of thought.', d: 'A lightweight SDK records the inner monologue your team is already generating — drafts, edits, second-guesses, retries.' },
  { label: 'Reason', kind: 'reason', h: 'Train on how decisions form.', d: "We don't fine-tune on right answers. We fine-tune on the search that found them — branches kept, branches abandoned." },
  { label: 'Initiate', kind: 'initiate', h: 'The model acts between turns.', d: 'Agents trigger themselves. They open the next file, draft the next message, and hand you something to react to.' },
  { label: 'Adapt', kind: 'adapt', h: 'Compounding from real use.', d: "Every action becomes a new signal. Models keep learning the texture of your team — without a re-train." },
]

function StepCard({ step, idx, active, onActivate }: { step: typeof steps[0]; idx: number; active: boolean; onActivate: () => void }) {
  const tiltRef = useTilt({ max: 5, scale: 1.01 })
  const revealRef = useReveal({ y: 36, blur: 5, delay: idx * 90 })
  return (
    <div ref={(el) => { (tiltRef as any).current = el; (revealRef as any).current = el }} className={`step-card tilt ${active ? 'active' : ''}`} onClick={onActivate} onMouseEnter={onActivate}>
      <div className="step-inner" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
        <div className="step-top"><span>{String(idx + 1).padStart(2, '0')} / 04</span><span>{step.label}</span></div>
        <div><h3 className="step-h">{step.h}</h3><p className="step-d">{step.d}</p></div>
        <div className="step-illu"><StepIllustration kind={step.kind} /></div>
      </div>
    </div>
  )
}

export function Platform() {
  const [active, setActive] = useState(0)
  const headRef = useReveal({ y: 24, blur: 4 })
  const sectionCb = useCallback((p: number) => {
    const idx = Math.max(0, Math.min(3, Math.floor((p - 0.2) / 0.6 * 4)))
    setActive(curr => curr === idx ? curr : idx)
  }, [])
  const sectionRef = useSectionProgress(sectionCb)

  return (
    <section className="platform" id="platform" ref={sectionRef}>
      <div className="platform-head" ref={headRef}>
        <div>
          <span className="eyebrow">The Platform</span>
          <h2><ScrollChars text="A loop, not a prompt." stagger={26} y={28} blur={8} /></h2>
        </div>
        <p className="lede">Proactive instruments your product, trains on the stream of thought it captures, then closes the loop with actions you didn't have to ask for.</p>
      </div>
      <div className="platform-grid">
        {steps.map((s, idx) => <StepCard key={s.label} step={s} idx={idx} active={active === idx} onActivate={() => setActive(idx)} />)}
      </div>
    </section>
  )
}

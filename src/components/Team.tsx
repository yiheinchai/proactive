import { useCallback } from 'react'
import { useReveal, useCounter, useFloat, useSectionProgress } from '../hooks/useMotion'
import { ScrollChars } from './ScrollChars'
import { TrainScene } from './Illustrations'

const pedigrees = ['Anthropic', 'OpenAI', 'DeepMind', 'Stanford AI Lab', 'Meta FAIR', 'Adept', 'MosaicML']

export function Team() {
  const headRef = useReveal({ y: 30, blur: 5 })
  const fundRef = useReveal({ y: 50, blur: 0, delay: 120 })
  const counterRef = useCounter({ to: 18, prefix: '$', suffix: 'M', duration: 1800 })
  const trainRef = useFloat({ speed: 0.12 })
  const sectionCb = useCallback((p: number, el: HTMLElement) => {
    const row = el.querySelector<HTMLElement>('.pedigree')
    if (row) row.style.transform = `translateX(${((p - 0.5) * -80).toFixed(2)}px)`
  }, [])
  const sectionRef = useSectionProgress(sectionCb)

  return (
    <section className="team" id="team" ref={sectionRef}>
      <div className="team-head" ref={headRef}>
        <span className="eyebrow">The Team</span>
        <h2>
          <ScrollChars text="Built by the researchers who first" stagger={14} y={26} blur={8} />
          <br />
          <span className="serif-italic" style={{ fontWeight: 400 }}><ScrollChars text="trained models to notice." stagger={14} y={26} blur={8} /></span>
        </h2>
        <p>The team behind continual-learning agents, foundation models for embodied AI, and the original stream-of-thought datasets. Now building the infrastructure to bring agency to every product.</p>
      </div>
      <div className="pedigree">
        {pedigrees.map((lab, i) => <span className="p-lab" key={i}>{lab}</span>)}
      </div>
      <div className="funding" ref={fundRef}>
        <div>
          <div className="eyebrow" style={{ color: 'rgba(247,240,220,0.6)' }}>The Raise</div>
          <h3><span ref={counterRef}>$18M</span><sub>Seed</sub></h3>
          <p style={{ margin: 0, color: 'rgba(247,240,220,0.7)', fontSize: 16, maxWidth: 380, lineHeight: 1.55 }}>Led by conviction, joined by the researchers who built the field.</p>
        </div>
        <div>
          <h3 className="backers-h">Backed by founders & operators in AI</h3>
          <div className="backers-grid">
            <div className="backer-tile">Conviction</div>
            <div className="backer-tile">South Park Commons</div>
            <div className="backer-tile">Founders Fund</div>
            <div className="backer-tile icon"><svg width="36" height="36" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="none" stroke="#f4e1be" strokeWidth="2" /><path d="M10 16 L14 20 L22 12" stroke="#f4e1be" strokeWidth="2" fill="none" /></svg></div>
            <div className="backer-tile" style={{ fontSize: 14, lineHeight: 1.2 }}>+ angels<br />from 14 labs</div>
            <div className="backer-tile icon"><svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><path d="M6 24 L16 6 L26 24 Z" fill="none" stroke="#f4e1be" strokeWidth="2" /></svg></div>
          </div>
        </div>
        <div className="train-scene" ref={trainRef}><TrainScene width={560} /></div>
      </div>
    </section>
  )
}

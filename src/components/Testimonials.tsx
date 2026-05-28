import { useState } from 'react'
import { useReveal } from '../hooks/useMotion'
import { OrbCreature, CitySkyline } from './Illustrations'

const QUOTES = [
  { brand: 'acuity', tag: 'Agency for Ops', body: 'We stopped writing prompts. Acuity\'s ops agent watches what our team does all day and just… does it the next morning. Proactive built the only platform we\'ve seen that lets a model develop intent.', attrib: '— Naomi Crane, Co-founder, Acuity', palette: 'warm' as const, illustration: 'orb-warm' },
  { brand: 'Linden Labs', tag: 'Agency for Research', body: 'Stream-of-thought training was a curiosity for us until Proactive showed us a model that opened the right paper before we asked. It now triages literature for the whole lab.', attrib: '— Dr. Wren Holloway, Head of Research, Linden Labs', palette: 'mint' as const, illustration: 'orb-mint' },
  { brand: 'PARSEC', tag: 'Agency for Engineering', body: 'The shift isn\'t \'smarter answers.\' It\'s that the agent now files PRs we forgot we needed. After eight weeks on Proactive, our oncall load dropped 41%.', attrib: '— Devin Marsh, Staff Eng, PARSEC', palette: 'cool' as const, illustration: 'city' },
]

export function Testimonials() {
  const [i, setI] = useState(0)
  const stageRef = useReveal({ y: 40, blur: 4, delay: 100 })
  const q = QUOTES[i]
  const next = () => setI(x => (x + 1) % QUOTES.length)
  const prev = () => setI(x => (x - 1 + QUOTES.length) % QUOTES.length)

  return (
    <section className="testimonials">
      <div className="quote-stage" ref={stageRef}>
        <div className={`quote-card ${q.palette === 'mint' ? 'alt-1' : q.palette === 'cool' ? 'alt-2' : ''}`} key={i}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="meta">
              <span className="brand-mark">
                {q.brand === 'Linden Labs' ? <span style={{ fontFamily: "'Instrument Serif',serif", fontStyle: 'italic', fontSize: 28 }}>Linden Labs</span>
                  : q.brand === 'PARSEC' ? <span style={{ fontFamily: "'Geist Mono', monospace", letterSpacing: '0.18em', fontSize: 15, fontWeight: 500 }}>PARSEC</span>
                  : <><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#1d2336" /><circle cx="12" cy="12" r="4" fill="#f4e1be" /></svg>{q.brand}</>}
              </span>
              <span className="tag">{q.tag}</span>
            </div>
            <div className="body" aria-live="polite">
              <span className="serif-italic" style={{ fontSize: 34, lineHeight: 0, verticalAlign: '-0.25em', marginRight: 6 }}>"</span>
              {q.body}
              <span className="attrib mono" style={{ textTransform: 'none', fontSize: 14, letterSpacing: '0.02em' }}>{q.attrib}</span>
            </div>
            <button className="read-more">Read the case study →</button>
          </div>
          <div className="quote-illu">
            {q.illustration === 'city' ? <CitySkyline size={260} /> : <OrbCreature size={280} variant={q.palette === 'mint' ? 'mint' : q.palette === 'cool' ? 'cool' : 'warm'} />}
          </div>
        </div>
        <div className="quote-nav">
          <button onClick={prev} aria-label="Previous testimonial">←</button>
          <button onClick={next} aria-label="Next testimonial">→</button>
        </div>
      </div>
      <div className="dots">
        {QUOTES.map((_, idx) => <button key={idx} className={idx === i ? 'active' : ''} onClick={() => setI(idx)} aria-label={`Show testimonial ${idx + 1}`} aria-current={idx === i ? 'true' : undefined} />)}
      </div>
    </section>
  )
}

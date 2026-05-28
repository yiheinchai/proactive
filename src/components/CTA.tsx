import { useReveal, useMagnetic } from '../hooks/useMotion'
import { ScrollChars } from './ScrollChars'

export function CTA() {
  const headRef = useReveal({ y: 40, blur: 8, delay: 0 })
  const primaryRef = useMagnetic({ strength: 0.35, distance: 120 })
  const secondaryRef = useMagnetic({ strength: 0.35, distance: 120 })

  return (
    <section className="cta">
      <div ref={headRef}>
        <h2>
          <ScrollChars text="Change what your AI" stagger={28} y={32} blur={10} />{' '}
          <span className="serif-italic" style={{ fontWeight: 400 }}><ScrollChars text="does next." stagger={28} y={32} blur={10} /></span>
        </h2>
        <div className="actions">
          <button ref={primaryRef} className="a-primary magnetic"><span className="mag-inner">Book a Demo</span></button>
          <button ref={secondaryRef} className="a-secondary magnetic"><span className="mag-inner">See Open Roles</span></button>
        </div>
      </div>
    </section>
  )
}

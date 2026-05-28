import { useState, useEffect } from 'react'
import { Mark } from './Illustrations'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className={`nav-wrap ${scrolled ? '' : 'is-top'}`}>
      <nav className={`nav ${scrolled ? 'floating' : ''}`}>
        <a href="#top" className="brand" aria-label="Proactive">
          <Mark size={26} />
          <span>Proactive</span>
        </a>
        <div className="links">
          <a href="#notes">Field Notes</a>
          <a href="#platform">Platform <span className="arrow">↗</span></a>
          <a href="#research">Research <span className="arrow">↗</span></a>
          <a href="#careers">Careers <span className="arrow">↗</span></a>
        </div>
        <div className="ctas">
          <button className="btn coral">Get in Touch</button>
          <button className="btn cream">Book a Demo</button>
        </div>
      </nav>
    </div>
  )
}

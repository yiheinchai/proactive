import { Wordmark } from './Illustrations'

export function Footer() {
  return (
    <footer>
      <div className="footer-cols">
        <div>
          <h4>Explore</h4>
          <ul><li>Field Notes</li><li>Platform</li><li>Research</li><li>Careers</li></ul>
        </div>
        <div>
          <h4>Connect</h4>
          <ul><li>LinkedIn</li><li>X / Twitter</li><li>research@proactive.ai</li></ul>
        </div>
        <div>
          <h4>Legal</h4>
          <ul><li>Privacy</li><li>Terms</li><li>SOC 2 Type II</li></ul>
        </div>
      </div>
      <div className="footer-meta">
        <span>Proactive AI © 2026</span>
        <span style={{ opacity: 0.4 }}>·</span>
        <span>Made in San Francisco</span>
      </div>
      <div className="wordmark"><Wordmark /></div>
    </footer>
  )
}

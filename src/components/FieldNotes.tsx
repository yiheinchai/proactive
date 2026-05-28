import { useCallback } from 'react'
import { useReveal, useTilt, useSectionProgress } from '../hooks/useMotion'
import { ScrollChars } from './ScrollChars'
import { NoteThumb } from './Illustrations'

const posts = [
  { tag: 'Essay', date: '2026 · 04', title: 'The end of frozen software.', excerpt: 'If a product can\'t get smarter from being used, it is an artifact. We argue the case for living systems.', img: 'alt' },
  { tag: 'Research', date: '2026 · 03', title: 'What stream-of-thought training actually learns.', excerpt: 'An ablation on 47B parameters: which signals from the inner monologue produce agency, and which produce noise.', img: 'default' },
  { tag: 'Field Report', date: '2026 · 02', title: 'Eight weeks inside Acuity\'s ops team.', excerpt: 'What changed — and what didn\'t — when an agent stopped waiting to be asked.', img: 'alt2' },
]

function NoteCard({ post, idx }: { post: typeof posts[0]; idx: number }) {
  const tiltRef = useTilt({ max: 4, scale: 1.015 })
  const revealRef = useReveal({ y: 40, blur: 6, delay: idx * 100 })
  return (
    <article ref={(el) => { (tiltRef as any).current = el; (revealRef as any).current = el }} className="note-card tilt">
      <div className={`note-image ${post.img === 'alt' ? 'alt' : post.img === 'alt2' ? 'alt2' : ''}`}><NoteThumb idx={idx} /></div>
      <div className="note-body">
        <span className="pill-tag">{post.tag}</span>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <div className="note-date">{post.date}</div>
      </div>
    </article>
  )
}

export function FieldNotes() {
  const headRef = useReveal({ y: 24, blur: 4 })
  const sectionCb = useCallback((_p: number, el: HTMLElement) => {
    el.querySelectorAll<SVGSVGElement>('.note-image svg').forEach((svg, i) => {
      const offset = (_p - 0.5) * (18 + i * 6)
      svg.style.transform = `translateY(${offset.toFixed(2)}px) scale(1.08)`
    })
  }, [])
  const sectionRef = useSectionProgress(sectionCb)

  return (
    <section className="notes" id="notes" ref={sectionRef}>
      <div className="notes-head" ref={headRef}>
        <div>
          <span className="eyebrow">Field Notes</span>
          <h2><ScrollChars text="Research, in the open." stagger={22} y={26} blur={8} /></h2>
        </div>
        <a href="#" style={{ borderBottom: '1px solid var(--ink)', paddingBottom: 2, fontSize: 15, fontWeight: 500 }}>View all notes →</a>
      </div>
      <div className="notes-grid">
        {posts.map((p, i) => <NoteCard key={i} post={p} idx={i} />)}
      </div>
    </section>
  )
}

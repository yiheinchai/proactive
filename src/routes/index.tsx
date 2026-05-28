import { createRoute } from '@tanstack/react-router'
import { Route as rootRoute } from './__root'
import { useDocScroll } from '../hooks/useMotion'
import { Nav } from '../components/Nav'
import { Hero } from '../components/Hero'
import { Partners } from '../components/Partners'
import { Testimonials } from '../components/Testimonials'
import { Vision } from '../components/Vision'
import { Platform } from '../components/Platform'
import { Team } from '../components/Team'
import { FieldNotes } from '../components/FieldNotes'
import { CTA } from '../components/CTA'
import { Footer } from '../components/Footer'

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})

function HomePage() {
  const progressRef = useDocScroll()
  return (
    <div className="page">
      <div className="scroll-progress" ref={progressRef}><i /></div>
      <Nav />
      <Hero />
      <Partners />
      <Testimonials />
      <Vision />
      <Platform />
      <Team />
      <FieldNotes />
      <CTA />
      <Footer />
    </div>
  )
}

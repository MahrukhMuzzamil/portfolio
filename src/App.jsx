import { useEffect } from 'react'
import Lenis from 'lenis'
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import CardTunnel from './components/CardTunnel'
import Impact from './components/Impact'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import SparkleTrail from './components/SparkleTrail'
import { setLenis } from './scroll'

function ScrollRibbon() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })
  return <motion.div className="fixed inset-x-0 top-0 z-[70] h-1.5 origin-left bg-rose" style={{ scaleX }} />
}

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    setLenis(lenis)
    let raf
    const loop = (t) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <ScrollRibbon />
      <SparkleTrail />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Impact />
        <CardTunnel />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
    </MotionConfig>
  )
}

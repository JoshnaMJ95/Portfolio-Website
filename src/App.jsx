import { useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function CursorGlow() {
  const cursorRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const ring = ringRef.current
    if (!cursor || !ring) return

    let ringX = 0
    let ringY = 0
    let curX = 0
    let curY = 0
    let lastX = 0
    let lastY = 0

    const move = (e) => {
      curX = e.clientX
      curY = e.clientY

      // Instantly move the arrow cursor
      cursor.style.left = `${curX}px`
      cursor.style.top = `${curY}px`

      // Rotate in direction of movement
      const dx = curX - lastX
      const dy = curY - lastY
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90
        cursor.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`
      }

      lastX = curX
      lastY = curY
    }

    // Smooth trailing ring using requestAnimationFrame
    const animateRing = () => {
      ringX += (curX - ringX) * 0.15
      ringY += (curY - ringY) * 0.15
      ring.style.left = `${ringX}px`
      ring.style.top = `${ringY}px`
      requestAnimationFrame(animateRing)
    }
    animateRing()

    const onDown = () => ring.classList.add('clicking')
    const onUp = () => ring.classList.remove('clicking')

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="cursor-glow" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  )
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-bg">
      {/* Noise texture overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Cursor glow effect */}
      <CursorGlow />

      {/* Navigation */}
      <Navbar />

      {/* Page sections */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

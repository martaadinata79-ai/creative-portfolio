import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SelectedWork from './components/SelectedWork'
import WhatIDo from './components/WhatIDo'
import HowWeWork from './components/HowWeWork'
import WorkGallery from './components/WorkGallery'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const currentSection = useRef(0)
  const wheelLocked = useRef(false)
  const lastWheelTime = useRef(0)
  const touchStartY = useRef(0)

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section'))

    const goToSection = (direction) => {
      if (wheelLocked.current) return

      const current = currentSection.current
      const next = Math.max(0, Math.min(current + direction, sections.length - 1))

      if (next === current) return

      currentSection.current = next
      wheelLocked.current = true

      sections[next].classList.remove('section-enter')
      void sections[next].offsetWidth
      sections[next].classList.add('section-enter')

      sections[next].scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })

      setTimeout(() => {
        wheelLocked.current = false
        sections[next].classList.remove('section-enter')
      }, 200) // Waktu jeda agar tidak bablas saat di-swipe/scroll
    }

    // 1. Handler Scroll Mouse (Desktop)
    const handleWheel = (e) => {
      if (menuOpen || document.body.classList.contains('popup-open')) return
      e.preventDefault()

      const now = Date.now()
      if (now - lastWheelTime.current < 100 || wheelLocked.current) return

      lastWheelTime.current = now
      const direction = e.deltaY > 0 ? 1 : -1
      goToSection(direction)
    }

    // 2. Handler Swipe Layar Sentuh (Mobile Fix)
    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0].clientY
    }

    const handleTouchMove = (e) => {
      if (menuOpen || document.body.classList.contains('popup-open')) return
      // Mencegah scroll bawaan browser HP agar tidak bertabrakan
      e.preventDefault()
    }

    const handleTouchEnd = (e) => {
      if (menuOpen || document.body.classList.contains('popup-open')) return
      
      const touchEndY = e.changedTouches[0].clientY
      const diffY = touchStartY.current - touchEndY

      // Ambang batas usapan jari (minimal 40px swipe untuk pindah section)
      if (Math.abs(diffY) > 40) {
        const direction = diffY > 0 ? 1 : -1
        goToSection(direction)
      }
    }

    // Pasang Event Listener
    window.addEventListener('wheel', handleWheel, { passive: false, capture: true })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: false })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      window.removeEventListener('wheel', handleWheel, { capture: true })
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [menuOpen])

  return (
    <main>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero menuOpen={menuOpen} />
      <SelectedWork />
      <WhatIDo />
      <HowWeWork />
      <WorkGallery />
      <CTA />
      <section className="footer-section">
        <Footer />
      </section>
    </main>
  )
}
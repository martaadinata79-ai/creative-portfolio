import './CTA.css'

import { useReveal } from '../hooks/useReveal'
import { useEffect, useRef, useState } from 'react'

function CTA() {

  const [titleRef, titleVisible] = useReveal()
const ctaRef = useRef(null)
const [ctaLeaving, setCtaLeaving] = useState(false)

useEffect(() => {
  const handleScroll = () => {
    if (!ctaRef.current) return

    const rect = ctaRef.current.getBoundingClientRect()

    setCtaLeaving(rect.top < -100)
  }

  handleScroll()

  window.addEventListener('scroll', handleScroll, {
    passive: true
  })

  return () => {
    window.removeEventListener('scroll', handleScroll)
  }
}, [])

  return (

    <section
    id='cta'
  ref={ctaRef}
  className={`cta-section ${ctaLeaving ? 'cta-leaving' : ''}`}
>

      {/* =========================
          HEADER
      ========================= */}

      <div className="cta-header">

        <span>LET'S TALK</span>

        <span>05 / 05</span>

      </div>


      {/* =========================
          INTRO
      ========================= */}

      <div className="cta-intro">

        <h2
          ref={titleRef}
          className={
            titleVisible
              ? 'reveal-text is-visible'
              : 'reveal-text'
          }
        >
          LET'S MAKE
          <br />
          IT VISIBLE
          <span className="red-dot">.</span>
        </h2>


        <div className="reveal-mask">

          <p className={
        titleVisible
        ? 'cta-description is-visible'
        : 'cta-description'
         }>

            Punya ide untuk bisnis Anda?
            Ceritakan pada kami, dan mari buat
            brand Anda lebih terlihat.

          </p>

        </div>

      </div>


      {/* =========================
          ACTION
      ========================= */}

      <div className="cta-action">

        <a     href="https://wa.me/6285372112879?text=Hi%20Jejak%20Sticker%2C%20I%27d%20like%20to%20start%20a%20project."
        target="_blank"
        rel="noopener noreferrer">

          <span>MULAI KERJA SAMA</span>

          <span className="cta-arrow">↗</span>

        </a>

      </div>

        <div className="cta-photo">

        <img
            src="/images/injourney-mandalika_result.webp"
            alt="Pemasangan Sticker Lajur Balap Circuit Mandalika"
        />

        </div>
      {/* =========================
          FOOTER LABEL
      ========================= */}

      <div className="cta-footer">

        <span>
          BRANDING / PRINT / INSTALLATION
        </span>

        <span>
          GET IN TOUCH ↓
        </span>

      </div>

    </section>

  )

}

export default CTA
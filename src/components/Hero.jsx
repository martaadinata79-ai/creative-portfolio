import './Hero.css'
import { useEffect, useState } from 'react'

function Hero({ menuOpen }) {

  const [isActive, setIsActive] = useState(true)

  useEffect(() => {

    const hero = document.querySelector('#home')

    if (!hero) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsActive(entry.isIntersecting)
      },
      {
        threshold: 0.6
      }
    )

    observer.observe(hero)

    return () => {
      observer.disconnect()
    }

  }, [])

  return (

    <section id="home" className={`hero ${isActive ? 'is-active' : ''}`}>

      <img
        src="/images/aburi-sushi-resto-cutting-sticker.webp"
        alt="Cutting Sticker Aburi Sushi Resto"
        className="hero-image"
      />

      <div className="hero-overlay">

        {!menuOpen && (

          <div className="hero-content">

            <div className="hero-title-mask">
              <h1 className="hero-title">
                DESIGN
                <br />
                THAT
                <br />
                <span className="last-word">
                  MOVES<span className="red-dot">.</span>
                </span>
              </h1>
            </div>

            <div className="hero-description-mask">
              <p className="hero-description">
              Kami membantu bisnis anda di seluruh wilayah Denpasar - Bali tampil 
              lebih menonjol melalui sticker, vehicle wrapping, branding, 
              digital printing, dan advertising.
              </p>
            </div>

          </div>

        )}

        {!menuOpen && (

          <div className="hero-bottom">
            <span>STICKER / BRANDING</span>
            <span>PRINTING / ADVERTISING</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>

        )}

      </div>

    </section>
  )
}

export default Hero
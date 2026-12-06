import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-top">

        <div className="footer-brand">
          <h2>JEJAK STICKER<span className="red-dot">.</span></h2>
          <p>
            Sticker, branding, printing, and installation
            for businesses in Denpasar and Bali.
          </p>
        </div>

        <div className="footer-links">

          <div className="footer-column">
            <span className="footer-label">SERVICES</span>
              <a href="#work-gallery">PRINTING</a>
              <a href="#work-gallery">VEHICLE WRAPPING</a>
              <a href="#work-gallery">SANDBLAST & KACA FILM</a>
          </div>

          <div className="footer-column">
            <span className="footer-label">CONTACT</span>

            <a
              href="https://wa.me/6285372112879?text=Hi%20Jejak%20Sticker%2C%20I%27d%20like%20to%20start%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
            >
              WHATSAPP ↗
            </a>

            <a href="mailto:martaadinata4@gmail.com">
              EMAIL ↗
            </a>

            {/*<a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
           
              INSTAGRAM ↗
            </a> >*/}
          </div>

          <div className="footer-column">
              <span className="footer-label">LOCATION</span>

              <a
                href="https://share.google/waxpFE2fGRHzYI02W"
                target="_blank"
                rel="noopener noreferrer"
              >
                DENPASAR, BALI ↗
              </a>

              <span className="footer-location">
                INDONESIA
              </span>

              <a
                href="https://maps.app.goo.gl/nyg1rCiQFdH6DFYG7"
                target="_blank"
                rel="noopener noreferrer"
              >
                MATARAM, LOMBOK ↗
              </a>

              <span className="footer-location">
                INDONESIA
              </span>
            </div>
          </div>
      </div>

      <div className="footer-bottom">

        <span>DENPASAR, BALI — INDONESIA</span>

        <span>© 2026 JEJAK STICKER</span>

        <span>ALL RIGHTS RESERVED</span>

      </div>

    </footer>
  )
}

export default Footer
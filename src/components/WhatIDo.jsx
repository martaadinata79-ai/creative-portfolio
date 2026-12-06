import './WhatIDo.css'
import { useReveal } from '../hooks/useReveal'
function WhatIDo() {
   const [titleRef, titleVisible] = useReveal()
  return (
    <section className="what-section" id="services">

      {/* HEADER */}
      <div className="what-header">
        <span>WHAT I DO</span>
        <span>02 / 05</span>
      </div>


      {/* INTRO */}
      <div className="what-intro">

        <h2 ref={titleRef}
        className={`reveal-text ${titleVisible ? 'is-visible' : ''}`}>
          YANG
          <br />
          KAMI KERJAKAN<span className='red-dot'>.</span>
        </h2>

          <div className='servicemask-reveal'>
            <p className='what-description'>
  Kami membantu bisnis di Denpasar - Bali melalui
  sticker, wrapping, branding, printing, dan advertising.
            </p>
          </div>
      </div>


      {/* SERVICES */}
      <div className="what-services">

        {/* 01 */}
        <div className='servicemask-reveal'>
          <div className="what-service service-1">
            <div className="what-service-number">
              01
            </div>
            <div>
              <h3>PRINTING & ADVERTISING</h3>
              <ul>
                <li>Branding Kendaraan</li>
                <li>Digital Printing</li>
                <li>Display Promosi</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 02 */}
        <div className='servicemask-reveal'>
          <div className="what-service service-2">
            <div className="what-service-number">
              02
            </div>
            <div>
              <h3>WRAPPING</h3>
              <ul>
                <li>Vehicle Wrapping</li>
                <li>Sandblast</li>
                <li>Kaca Film</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 03 */}
        <div className='servicemask-reveal'>
          <div className="what-service service-3">
            <div className="what-service-number">
              03
            </div>
            <div>
              <h3>INSTALASI DI LOKASI</h3>
              <ul>
                <li>Pengerjaan di lokasi</li>
                <li>Penyesuaian dilapangan</li>
                <li>Kualitas & tim profesional</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 04 */}
        <div className='servicemask-reveal'>
            <div className="what-service service-4">
              <div className="what-service-number">
                04
              </div>
              <div>
                <h3>GARANSI</h3>
                <ul>
                  <li>Garansi pengerjaan</li>
                  <li>Quality check</li>
                  <li>Dukungan setelah pemasangan</li>
                </ul>
              </div>
            </div>
        </div>
      </div>


      {/* IMAGE PANEL */}
      <div className="what-image-panel">

        <img
          src="/images/portfolio/pemasangan-nuanu-sandblast.webp"
          alt="Pemasangan Sticker Sanblast NUANU"
        />

        <div className="what-image-overlay"></div>

        <div className="what-image-label">
          NUANU SANDBLAST GLASS
        </div>

      </div>


      {/* FOOTER */}
      <div className="what-footer">

        <span>
          BRANDING THAT WORKS IN THE REAL WORLD
        </span>

        <span>
          KEEP EXPLORING ↓
        </span>

      </div>

    </section>
  )
}

export default WhatIDo
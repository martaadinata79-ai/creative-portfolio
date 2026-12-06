import './HowWeWork.css'
import { useReveal } from '../hooks/useReveal'

function HowWeWork() {
  const [titleRef, titleVisible] = useReveal()

  return (

    <section className="how-section" id="how">

      <div className="how-header">
        <span>HOW WE WORK</span>
        <span>03 / 05</span>
      </div>

      <div className="how-intro">
        <h2  ref={titleRef}
          className={titleVisible ? 'reveal-text is-visible' : 'reveal-text'}>
          DARI IDE
          <br />
          JADI NYATA<span className='red-dot'>.</span>
        </h2>
        <div className="reveal-mask">
          <p className='how-description'>
           Dari konsep hingga pemasangan, kami mengubah ide menjadi hasil 
           branding, sticker, wrapping, dan printing yang siap
           digunakan di lapangan.
          </p>
        </div>
      </div>

      <div className="how-process">
          <div className="reveal-mask">
            <div className="how-step step-1">
              <span className="step-number">01</span>

              <div>
                <h3>DISCOVER</h3>
                <p>
                 Memahami brand, kebutuhan, dan ruang yang Anda miliki.
                </p>
              </div>
            </div>
        </div>

          <div className="reveal-mask">
            <div className="how-step step-2">
              <span className="step-number">02</span>

              <div>
                <h3>DESIGN</h3>
                <p>
                 Mengubah ide menjadi konsep visual yang tepat.
                </p>
              </div>
            </div>
          </div>

        <div className="reveal-mask">
          <div className="how-step step-3">
            <span className="step-number">03</span>
            <div>
              <h3>PRODUCE</h3>
              <p>
                Mencetak, memotong, wrapping, dan mengerjakan setiap detail dengan presisi.
              </p>
            </div>
          </div>
        </div>
        <div className="reveal-mask">
          <div className="how-step step-4">
            <span className="step-number">04</span>

            <div>
              <h3>INSTALL</h3>
              <p>
                Memasang hasil akhir di lokasi dan memastikan
                setiap detail siap digunakan di dunia nyata.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="how-footer">
        <span>FROM CONCEPT TO REAL WORLD</span>
        <span>KEEP EXPLORING ↓</span>
      </div>
      <div className="how-panel">
    <div className="how-panel-line"></div>

    <div className="how-panel-text">
        
    </div>
    </div>

    </section>
  )
}

export default HowWeWork
import './WorkGallery.css'

import {
  useEffect,
  useRef,
  useState
} from 'react'

import { createPortal } from 'react-dom'

import { useReveal } from '../hooks/useReveal'


function WorkGallery() {

  // =====================================================
  // REVEAL
  // =====================================================

  const [sectionRef, sectionVisible] =
    useReveal(0.05)

  const getImageAlt = (image) => {
  const filename = image
    .split('/')
    .pop()
    .replace(/\.[^/.]+$/, '')

  return filename
    .replace(/-/g, ' ')
    .replace(/\b\w/g, char => char.toUpperCase())
}
  // =====================================================
  // POPUP IMAGE
  // =====================================================

  const [selectedImage, setSelectedImage] =
    useState(null)

  const [isPopupClosing, setIsPopupClosing] =
    useState(false)

  const sourceRef =
    useRef(null)

    const ignoreNextFloatingClick = useRef(false)
  // =====================================================
  // SLIDER 1
  // =====================================================

  const galleryTrackRef =
    useRef(null)

  const galleryPosition =
    useRef(0)

  const isHovering =
    useRef(false)

  const isDragging =
    useRef(false)

  const dragStartX =
    useRef(0)

  const dragStartPosition =
    useRef(0)

  const dragDistance =
    useRef(0)

  const pointerTarget =
    useRef(null)


  // =====================================================
  // SLIDER 2
  // =====================================================

  const galleryTrackRef2 =
    useRef(null)

  const galleryPosition2 =
    useRef(0)

  const isHovering2 =
    useRef(false)

  const isDragging2 =
    useRef(false)

  const dragStartX2 =
    useRef(0)

  const dragStartPosition2 =
    useRef(0)

  const dragDistance2 =
    useRef(0)

  const pointerTarget2 =
    useRef(null)


  // =====================================================
  // SLIDER 3
  // =====================================================

  const galleryTrackRef3 =
    useRef(null)

  const galleryPosition3 =
    useRef(0)

  const isHovering3 =
    useRef(false)

  const isDragging3 =
    useRef(false)

  const dragStartX3 =
    useRef(0)

  const dragStartPosition3 =
    useRef(0)

  const dragDistance3 =
    useRef(0)

  const pointerTarget3 =
    useRef(null)


  // =====================================================
  // POPUP SCROLL LOCK
  // =====================================================

  useEffect(() => {

    if (selectedImage) {

      document.body.classList.add(
        'popup-open'
      )

    } else {

      document.body.classList.remove(
        'popup-open'
      )

    }


    return () => {

      document.body.classList.remove(
        'popup-open'
      )

    }

  }, [selectedImage])


  // =====================================================
  // AUTO SLIDER
  // =====================================================

  useEffect(() => {

    let animationFrame


    const speed = 0.5


    const animate = () => {

      // =================================================
      // SLIDER 1
      // RIGHT → LEFT
      // =================================================

      if (
        !isHovering.current &&
        !isDragging.current &&
        !selectedImage
      ) {

        galleryPosition.current -=
          speed

      }


      if (galleryTrackRef.current) {

        const halfWidth =
          galleryTrackRef.current.scrollWidth / 2


        if (
          galleryPosition.current <=
          -halfWidth
        ) {

          galleryPosition.current +=
            halfWidth

        }


        if (
          galleryPosition.current >= 0
        ) {

          galleryPosition.current -=
            halfWidth

        }


        galleryTrackRef.current.style.transform =
          `translate3d(${galleryPosition.current}px, 0, 0)`

      }


      // =================================================
      // SLIDER 2
      // LEFT → RIGHT
      // =================================================

      if (
        !isHovering2.current &&
        !isDragging2.current &&
        !selectedImage
      ) {

        galleryPosition2.current +=
          speed

      }


      if (galleryTrackRef2.current) {

        const halfWidth =
          galleryTrackRef2.current.scrollWidth / 4


        if (
          galleryPosition2.current >= 0
        ) {

          galleryPosition2.current -=
            halfWidth

        }


        if (
          galleryPosition2.current <=
          -halfWidth
        ) {

          galleryPosition2.current +=
            halfWidth

        }


        galleryTrackRef2.current.style.transform =
          `translate3d(${galleryPosition2.current}px, 0, 0)`

      }


      // =================================================
      // SLIDER 3
      // RIGHT → LEFT
      // =================================================

      if (
        !isHovering3.current &&
        !isDragging3.current &&
        !selectedImage
      ) {

        galleryPosition3.current -=
          speed

      }


      if (galleryTrackRef3.current) {

        const halfWidth =
          galleryTrackRef3.current.scrollWidth / 2


        if (
          galleryPosition3.current <=
          -halfWidth
        ) {

          galleryPosition3.current +=
            halfWidth

        }


        if (
          galleryPosition3.current >= 0
        ) {

          galleryPosition3.current -=
            halfWidth

        }


        galleryTrackRef3.current.style.transform =
          `translate3d(${galleryPosition3.current}px, 0, 0)`

      }


      animationFrame =
        requestAnimationFrame(
          animate
        )

    }


    animationFrame =
      requestAnimationFrame(
        animate
      )


    return () => {

      cancelAnimationFrame(
        animationFrame
      )

    }

  }, [selectedImage])


  // =====================================================
  // SLIDER 1
  // POINTER ENTER
  // =====================================================

  const handleGalleryEnter = () => {

    isHovering.current = true

  }


  // =====================================================
  // SLIDER 1
  // POINTER LEAVE
  // =====================================================

  const handleGalleryLeave = () => {

    isHovering.current = false

  }


  // =====================================================
  // SLIDER 1
  // POINTER DOWN
  // =====================================================

  const handleGalleryPointerDown = (e) => {

    isDragging.current = true

    dragStartX.current =
      e.clientX

    dragStartPosition.current =
      galleryPosition.current

    dragDistance.current = 0


    pointerTarget.current =
      e.target.closest(
        '.gallery-item'
      )


    e.currentTarget.setPointerCapture(
      e.pointerId
    )

  }


  // =====================================================
  // SLIDER 1
  // POINTER MOVE
  // =====================================================

  const handleGalleryPointerMove = (e) => {

    if (!isDragging.current) {
      return
    }


    const distance =
      e.clientX -
      dragStartX.current


    dragDistance.current =
      Math.abs(distance)


    galleryPosition.current =
      dragStartPosition.current +
      distance


    if (galleryTrackRef.current) {

      const halfWidth =
        galleryTrackRef.current.scrollWidth / 2


      if (
        galleryPosition.current <=
        -halfWidth
      ) {

        galleryPosition.current +=
          halfWidth

        dragStartPosition.current +=
          halfWidth

      }


      if (
        galleryPosition.current >= 0
      ) {

        galleryPosition.current -=
          halfWidth

        dragStartPosition.current -=
          halfWidth

      }


      galleryTrackRef.current.style.transform =
        `translate3d(${galleryPosition.current}px, 0, 0)`

    }

  }


  // =====================================================
  // SLIDER 1
  // POINTER UP
  // =====================================================

  const handleGalleryPointerUp = (e) => {

    if (
      dragDistance.current <= 8 &&
      pointerTarget.current
    ) {

      const image =
        pointerTarget.current.querySelector(
          'img'
        )


      if (image) {

        sourceRef.current =
          pointerTarget.current.getBoundingClientRect()
          ignoreNextFloatingClick.current = true

        setSelectedImage(
          image.src
        )
setTimeout(() => {
  ignoreNextFloatingClick.current = false
}, 50)
      }

    }


    isDragging.current = false

    pointerTarget.current = null

    dragStartX.current = 0


    e.currentTarget.releasePointerCapture?.(
      e.pointerId
    )

  }


  // =====================================================
  // SLIDER 2
  // POINTER ENTER
  // =====================================================

  const handleGalleryEnter2 = () => {

    isHovering2.current = true

  }


  // =====================================================
  // SLIDER 2
  // POINTER LEAVE
  // =====================================================

  const handleGalleryLeave2 = () => {

    isHovering2.current = false

  }


  // =====================================================
  // SLIDER 2
  // POINTER DOWN
  // =====================================================

  const handleGalleryPointerDown2 = (e) => {

    isDragging2.current = true

    dragStartX2.current =
      e.clientX

    dragStartPosition2.current =
      galleryPosition2.current

    dragDistance2.current = 0


    pointerTarget2.current =
      e.target.closest(
        '.gallery-item'
      )


    e.currentTarget.setPointerCapture(
      e.pointerId
    )

  }


  // =====================================================
  // SLIDER 2
  // POINTER MOVE
  // =====================================================

  const handleGalleryPointerMove2 = (e) => {

    if (!isDragging2.current) {
      return
    }


    const distance =
      e.clientX -
      dragStartX2.current


    dragDistance2.current =
      Math.abs(distance)


    galleryPosition2.current =
      dragStartPosition2.current +
      distance


    if (galleryTrackRef2.current) {

      const halfWidth =
        galleryTrackRef2.current.scrollWidth / 2


      if (
        galleryPosition2.current >= 0
      ) {

        galleryPosition2.current -=
          halfWidth

        dragStartPosition2.current -=
          halfWidth

      }


      if (
        galleryPosition2.current <=
        -halfWidth
      ) {

        galleryPosition2.current +=
          halfWidth

        dragStartPosition2.current +=
          halfWidth

      }


      galleryTrackRef2.current.style.transform =
        `translate3d(${galleryPosition2.current}px, 0, 0)`

    }

  }


  // =====================================================
  // SLIDER 2
  // POINTER UP
  // =====================================================

  const handleGalleryPointerUp2 = (e) => {

    if (
      dragDistance2.current <= 8 &&
      pointerTarget2.current
    ) {

      const image =
        pointerTarget2.current.querySelector(
          'img'
        )


      if (image) {

        sourceRef.current =
          pointerTarget2.current.getBoundingClientRect()
           ignoreNextFloatingClick.current = true

        setSelectedImage(
          image.src
        )
        setTimeout(() => {
  ignoreNextFloatingClick.current = false
}, 50)

      }

    }


    isDragging2.current = false

    pointerTarget2.current = null

    dragStartX2.current = 0


    e.currentTarget.releasePointerCapture?.(
      e.pointerId
    )

  }


  // =====================================================
  // SLIDER 3
  // POINTER ENTER
  // =====================================================

  const handleGalleryEnter3 = () => {

    isHovering3.current = true

  }


  // =====================================================
  // SLIDER 3
  // POINTER LEAVE
  // =====================================================

  const handleGalleryLeave3 = () => {

    isHovering3.current = false

  }


  // =====================================================
  // SLIDER 3
  // POINTER DOWN
  // =====================================================

  const handleGalleryPointerDown3 = (e) => {

    isDragging3.current = true

    dragStartX3.current =
      e.clientX

    dragStartPosition3.current =
      galleryPosition3.current

    dragDistance3.current = 0


    pointerTarget3.current =
      e.target.closest(
        '.gallery-item'
      )


    e.currentTarget.setPointerCapture(
      e.pointerId
    )

  }


  // =====================================================
  // SLIDER 3
  // POINTER MOVE
  // =====================================================
  const handleGalleryPointerMove3 = (e) => {
    if (!isDragging3.current) {
      return
    }
    const distance =
      e.clientX -
      dragStartX3.current
    dragDistance3.current =
      Math.abs(distance)
    galleryPosition3.current =
      dragStartPosition3.current +
      distance
    if (galleryTrackRef3.current) {
      const halfWidth =
        galleryTrackRef3.current.scrollWidth / 2
      if (
        galleryPosition3.current <=
        -halfWidth
      ) {
        galleryPosition3.current +=
          halfWidth
        dragStartPosition3.current +=
          halfWidth
      }
      if (
        galleryPosition3.current >= 0
      ) {
        galleryPosition3.current -=
          halfWidth
        dragStartPosition3.current -=
          halfWidth
      }
      galleryTrackRef3.current.style.transform =
        `translate3d(${galleryPosition3.current}px, 0, 0)`
    }
  }
  // =====================================================
  // SLIDER 3
  // POINTER UP
  // =====================================================

  const handleGalleryPointerUp3 = (e) => {

    if (
      dragDistance3.current <= 8 &&
      pointerTarget3.current
    ) {

      const image =
        pointerTarget3.current.querySelector('img')


      if (image) {

        sourceRef.current =
          pointerTarget3.current.getBoundingClientRect()
          
ignoreNextFloatingClick.current = true
        setSelectedImage(
          image.src
        )
          setTimeout(() => {
            ignoreNextFloatingClick.current = false
        }, 50)

      }

    }


    isDragging3.current = false

    pointerTarget3.current = null

    dragStartX3.current = 0


    e.currentTarget.releasePointerCapture?.(
      e.pointerId
    )

  }


  // =====================================================
  // CLOSE POPUP
  // =====================================================

  const handleCloseGalleryPopup = () => {

    if (!sourceRef.current) {

      setIsPopupClosing(true)


      setTimeout(() => {

        setSelectedImage(null)

        setIsPopupClosing(false)

      }, 240)


      return

    }


    const source =
      sourceRef.current


    const card =
      document.querySelector(
        '.gallery-floating-card'
      )


    if (!card) {
      return
    }


    const current =
      card.getBoundingClientRect()


    const x =
      source.left +
      source.width / 2 -
      (
        current.left +
        current.width / 2
      )


    const y =
      source.top +
      source.height / 2 -
      (
        current.top +
        current.height / 2
      )


    const scale =
      Math.min(
        source.width /
          current.width,

        source.height /
          current.height
      )


    card.style.setProperty(
      '--return-x',
      `${x}px`
    )


    card.style.setProperty(
      '--return-y',
      `${y}px`
    )


    card.style.setProperty(
      '--return-scale',
      scale
    )


    setIsPopupClosing(true)


    setTimeout(() => {

      setSelectedImage(null)

      setIsPopupClosing(false)

      sourceRef.current = null

    }, 240)

  }


  // =====================================================
  // DATA
  // =====================================================

  const rowOne = [

    '/images/work/branding-distributor-resmi-alat-dapur-sppg-mbg.webp',
    '/images/work/branding-mobil-hilo.webp',
    '/images/work/branding-mobil-octo-cimb-niaga.webp',
    '/images/work/branding-logo-pickup.webp',
    '/images/work/wrapping-formula4-pocari-sweat-jenius.webp',
    '/images/work/bali-cara-cara-hotel-cutting.webp',
    '/images/work/bandung-collection-cutting.webp',
    '/images/work/formula4-mandalika-madurasa.webp',
    '/images/work/formula4-mandalika-liquimoly.webp',
    '/images/work/formula4-mandalika-tania.webp',
    '/images/work/maybank-branding-car.webp',
    '/images/work/Quickie-Coffee-sticker-wrapping.webp',
    '/images/work/sarana-bumi-lestari-cutting.webp',
    '/images/work/the-komu-hotel-cutting.webp',
    '/images/work/wraping-xl-sunsetroad.webp',
  ]


  const rowTwo = [

    '/images/work/sticker-sign-mandalika-injourney.webp',
    '/images/work/branding-wall-bandara-zainuddin-abdul-madjid-bandara-udara-international-lombok.webp',
    '/images/work/branding-bank-BRImo-mandalika.webp',
    '/images/work/1959-Cocktail-Bar-&-Dance-Club.webp',
    '/images/work/branding-wall-BRIprioritas.webp',
    '/images/work/branding-wall-room-pertamina-mandalika.webp',
    '/images/work/pemasangan-kaca-film.webp',
    '/images/work/kafin-wall-wraping.webp',
    '/images/work/pemasangan-nuanu-sandblast.webp',
    '/images/work/pemasangan-sunblast-kantor-denpasar.webp',
    '/images/work/royal-gym-oneway.webp',


  ]


  const rowThree = [

    '/images/work/branding-difotoin-id.webp',
    '/images/work/brams-barbershop-cutting.webp',
    '/images/work/display-frame-sticker-malaysiaairlane.webp',
    '/images/work/display-information-sticker-vietjet-air.webp',
    '/images/work/display-informatio-sticker-transnusa.webp',
    '/images/work/frame-sticker-ptjas.webp',
    '/images/work/lats-bagagebox-ptjas.webp',
    '/images/work/manual-handling-ptjas.webp',
    '/images/work/print-cut-sticker-ptjas.webp',
    '/images/work/pt-jas-airport-bike.webp',
    '/images/work/stimul8-wraping.webp',
    '/images/work/transnusa-sticker-display.webp',
    '/images/work/trolley-ptjas-emirates.webp',
    '/images/work/trolley-ptjas-saudi.webp',
    '/images/work/tujuwan-lounge-cutting.webp',
    '/images/work/vietjet-air-com-signage-impraboard.webp',
    '/images/work/vietjet-air-com-sticker-display.webp',
  ]


  // =====================================================
  // RENDER
  // =====================================================

  return (

    <>

      <section
        id="work-gallery"
        ref={sectionRef}
        className={`work-gallery ${
          sectionVisible
            ? 'is-visible'
            : ''
        }`}
      >

        {/* =================================================
            TOP
        ================================================= */}

        <div className="work-gallery-top">

          <span className="section-label">
            WORK
          </span>

          <span className="section-number">
            04 / 05
          </span>

        </div>


        {/* =================================================
            HEADER
        ================================================= */}

        <div className="work-gallery-header">

          <div className="gallery-title-mask">

            <div className="work-gallery-title">

              <h2>

                KARYA

                <br />

                YANG TERLIHAT

                <span className="red-dot">
                  .
                </span>

              </h2>

            </div>

          </div>


          <div className="gallery-description-mask">

            <p>

            Berbagai hasil kerja kami, dari branding dan printing hingga instalasi untuk kebutuhan bisnis Anda.

            </p>

          </div>

        </div>

<div className="gallery-container">
        {/* =================================================
            SLIDER 1
        ================================================= */}
        

        <div
          className="gallery-slider gallery-slider-1"

          onPointerEnter={
            handleGalleryEnter
          }

          onPointerLeave={
            handleGalleryLeave
          }

          onPointerDown={
            handleGalleryPointerDown
          }

          onPointerMove={
            handleGalleryPointerMove
          }

          onPointerUp={
            handleGalleryPointerUp
          }

          style={{
            touchAction: 'pan-y'
          }}
        >

          <div className="gallery-reveal"></div>


          <div
            className="gallery-track"
            ref={galleryTrackRef}
          >

            {[...rowOne, ...rowOne].map(
              (image, index) => (

                <div
                  className="gallery-item"
                  key={`row1-${index}`}
                >

                  <img
                    src={image}
                    alt={`Vehicle Wrapping - ${getImageAlt(image)}`}
                    draggable="false"
                  />

                </div>

              )
            )}

          </div>

        </div>


        {/* =================================================
            SLIDER 2
        ================================================= */}

        <div
          className="gallery-slider gallery-slider-2"

          onPointerEnter={
            handleGalleryEnter2
          }

          onPointerLeave={
            handleGalleryLeave2
          }

          onPointerDown={
            handleGalleryPointerDown2
          }

          onPointerMove={
            handleGalleryPointerMove2
          }

          onPointerUp={
            handleGalleryPointerUp2
          }

          style={{
            touchAction: 'pan-y'
          }}
        >

          <div className="gallery-reveal"></div>


          <div
            className="gallery-track"
            ref={galleryTrackRef2}
          >

            {[...rowTwo, ...rowTwo,...rowTwo,...rowTwo].map(
              (image, index) => (

                <div
                  className="gallery-item"
                  key={`row2-${index}`}
                >

                  <img
                    src={image}
                    alt={`Sandblast & Kaca Film - ${getImageAlt(image)}`}
                    draggable="false"
                  />

                </div>

              )
            )}

          </div>

        </div>


        {/* =================================================
            SLIDER 3
        ================================================= */}

        <div
          className="gallery-slider gallery-slider-3"

          onPointerEnter={
            handleGalleryEnter3
          }

          onPointerLeave={
            handleGalleryLeave3
          }

          onPointerDown={
            handleGalleryPointerDown3
          }

          onPointerMove={
            handleGalleryPointerMove3
          }

          onPointerUp={
            handleGalleryPointerUp3
          }

          style={{
            touchAction: 'pan-y'
          }}
        >

          <div className="gallery-reveal"></div>


          <div
            className="gallery-track"
            ref={galleryTrackRef3}
          >

            {[...rowThree, ...rowThree].map(
              (image, index) => (

                <div
                  className="gallery-item"
                  key={`row3-${index}`}
                >

                  <img
                    src={image}
                    alt={`Sticker & Display - ${getImageAlt(image)}`}
                    draggable="false"
                  />

                </div>

              )
            )}

          </div>

        </div>
</div>

        {/* =================================================
            FOOTER
        ================================================= */}

        <div className="work-gallery-footer">

          <span className="work-gallery-footer-title">
            PROJECT GALLERY
          </span>

          <span className="keep-exploring">
            KEEP EXPLORING →
          </span>

        </div>

      </section>


      {/* =================================================
          POPUP
      ================================================= */}

      {selectedImage &&

        createPortal(

          <div
            className={`gallery-floating ${
    isPopupClosing
      ? 'is-closing'
      : ''
  }`}
  onClick={() => {

    if (
      ignoreNextFloatingClick.current
    ) {
      return
    }

    handleCloseGalleryPopup()

  }}
          >

            <div className="gallery-floating-entry">

              <div
                className="gallery-floating-card"

                onClick={(e) =>
                  e.stopPropagation()
                }
              >

                <div className="gallery-floating-image">

                  <img
                    src={selectedImage}
                    alt={getImageAlt(selectedImage)}
                  />


                  <button
                    type="button"

                    className="gallery-floating-close"

                    onClick={
                      handleCloseGalleryPopup
                    }
                  >

                    ×

                  </button>

                </div>

              </div>

            </div>

          </div>,

          document.body

        )}

    </>

  )

}


export default WorkGallery
import './SelectedWork.css'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useReveal } from '../hooks/useReveal'


function SelectedWork() {

  // =========================
  // REVEAL
  // =========================

  const [sectionRef, sectionVisible] = useReveal(0.05)


  // =========================
  // FLOATING PROJECT
  // =========================

  const [selectedProject, setSelectedProject] = useState(null)
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {

  if (selectedProject) {
    document.body.classList.add('popup-open')
  } else {
    document.body.classList.remove('popup-open')
  }

  return () => {
    document.body.classList.remove('popup-open')
  }

}, [selectedProject])

  const sourceRef = useRef(null)


  // =========================
  // PROJECT DATA
  // =========================

  const projects = [

    
    {
      id: '01',
      title: 'Showcase Suka Ria',
      category: 'Wrapping',
      image: '/images/portfolio/showcase-suka-ria.webp',
    },

    {
      id: '02',
      title: 'BYD Atto 1 Alenna',
      category: 'Cutting',
      image: '/images/portfolio/byd-otto1.webp',
    },

    {
      id: '03',
      title: 'Operational Car The Komu Hotel',
      category: 'CUTTING',
      image: '/images/portfolio/the-komu-hotel-cutting.webp',
    },

    {
      id: '04',
      title: 'Display Frame Sticker',
      category: 'STICKER',
      image: '/images/portfolio/display-frame-sticker-malaysiaairlane.webp',
    },

    {
      id: '05',
      title: 'Branding Coffee Shop Kaf:n',
      category: 'WRAPPING',
      image: '/images/portfolio/kafin-wall-wraping.webp',
    },

    {
      id: '06',
      title: 'Display Frame Sticker',
      category: 'STICKER',
      image: '/images/portfolio/display-information-sticker-vietjet-air.webp',
    },

    {
      id: '07',
      title: 'Wrapping Car Formula 4 Mandalika',
      category: 'WRAPPING',
      image: '/images/portfolio/formula4-mandalika-tania.webp',
    },

    {
      id: '08',
      title: 'Sticker Sandblast Denpasar',
      category: 'WRAPPING',
      image: '/images/portfolio/pemasangan-sunblast-kantor-denpasar.webp',
    },

    {
      id: '09',
      title: 'Sticker Kaca Film Denpasar',
      category: 'KACA FILM',
      image: '/images/portfolio/pemasangan-kaca-film-rumah-pribadi.webp',
    },

    {
      id: '10',
      title: 'Sticker Lemari STIMUL8',
      category: 'WRAPPING',
      image: '/images/portfolio/stimul8-wraping.webp',
    },

    {
      id: '11',
      title: 'Wrapping Stand Quickie Coffee',
      category: 'WRAPPING',
      image: '/images/portfolio/Quickie-Coffee-sticker-wrapping.webp',
    },

    {
      id: '12',
      title: 'Sticker Sandblast NUANU',
      category: 'SANDBLAST',
      image: '/images/portfolio/pemasangan-nuanu-sandblast.webp',
    }

  ]


  // =========================
  // DUPLICATE PROJECTS
  // =========================

  const sliderProjects = [
    ...projects,
    ...projects,
  ]


  // =========================
  // SLIDER REFS
  // =========================

  const trackRef = useRef(null)
  const sliderRef = useRef(null)

  const position = useRef(0)

  const isHovering = useRef(false)

  const isDragging = useRef(false)

  const dragStartX = useRef(0)

  const dragStartPosition = useRef(0)

  const dragDistance = useRef(0)

  const pointerTarget = useRef(null)

  const ignoreNextFloatingClick = useRef(false)


  // =========================
  // AUTO SLIDER
  // =========================

  useEffect(() => {

    let animationFrame

    const speed = 0.5


    const animate = () => {

      // Auto slide hanya berjalan
      // kalau mouse tidak berada di slider
      // dan user tidak sedang drag

      if (
        !isHovering.current &&
        !isDragging.current
      ) {

        position.current -= speed

      }


      if (trackRef.current) {

        const halfWidth =
          trackRef.current.scrollWidth / 2


        // Infinite loop ke kiri

        if (
          position.current <= -halfWidth
        ) {

          position.current += halfWidth

        }


        // Infinite loop ke kanan

        if (
          position.current >= 0
        ) {

          position.current -= halfWidth

        }


        trackRef.current.style.transform =
          `translate3d(${position.current}px, 0, 0)`

      }


      animationFrame =
        requestAnimationFrame(animate)

    }


    animationFrame =
      requestAnimationFrame(animate)


    return () => {

      cancelAnimationFrame(
        animationFrame
      )

    }

  }, [])


  // =========================
  // POINTER ENTER
  // =========================

  const handlePointerEnter = () => {

    isHovering.current = true

  }


  // =========================
  // POINTER LEAVE
  // =========================

  const handlePointerLeave = () => {

    isHovering.current = false

    isDragging.current = false

  }


  // =========================
  // POINTER DOWN
  // =========================

  const handlePointerDown = (e) => {

  isDragging.current = true

  dragStartX.current = e.clientX

  dragStartPosition.current =
    position.current

  dragDistance.current = 0


  // Simpan elemen/card yang pertama kali diklik
  pointerTarget.current =
    e.target.closest('.work-image-wrapper')


  sliderRef.current?.setPointerCapture(
    e.pointerId
  )

  }


  // =========================
  // POINTER MOVE / DRAG
  // =========================

  const handlePointerMove = (e) => {

    if (!isDragging.current) return


    const distance =
      e.clientX - dragStartX.current


    dragDistance.current =
      Math.abs(distance)


    position.current =
      dragStartPosition.current +
      distance


    if (trackRef.current) {

      const halfWidth =
        trackRef.current.scrollWidth / 2


      // Infinite loop saat drag ke kiri

      if (
        position.current <= -halfWidth
      ) {

        position.current += halfWidth

        dragStartPosition.current +=
          halfWidth

      }


      // Infinite loop saat drag ke kanan

      if (
        position.current >= 0
      ) {

        position.current -= halfWidth

        dragStartPosition.current -=
          halfWidth

      }


      trackRef.current.style.transform =
        `translate3d(${position.current}px, 0, 0)`

    }

  }


  // =========================
  // POINTER UP
  // =========================

const handlePointerUp = (e) => {

  // Kalau gerakannya sangat sedikit,
  // anggap sebagai CLICK

  if (
    dragDistance.current <= 8 &&
    pointerTarget.current
  ) {

    const projectId =
      pointerTarget.current.closest(
        '.work-card'
      )?.className


    const project =
      sliderProjects.find((item) =>
        projectId?.includes(
          `work-card-${item.id}`
        )
      )


if (project) {

      sourceRef.current =
        pointerTarget.current.closest(
          '.work-card'
        )?.getBoundingClientRect()

      console.log(
        'OPEN PROJECT:',
        project.title
      )

      // Abaikan click yang masih tersisa
      // dari pointer interaction yang membuka popup
      ignoreNextFloatingClick.current = true

      setSelectedProject(project)

      setTimeout(() => {
        ignoreNextFloatingClick.current = false
      }, 50)

      }

  }


  // Reset drag

  isDragging.current = false

  pointerTarget.current = null


  sliderRef.current?.releasePointerCapture?.(
    e.pointerId
  )

}


  // =========================
  // OPEN PROJECT
  // =========================

  const handleOpenProject = (
    e,
    project
  ) => {

    e.stopPropagation()


    // Kalau user melakukan drag,
    // jangan buka popup

    if (
      dragDistance.current > 8
    ) {

      return

    }


    const card =
      e.currentTarget.closest(
        '.work-card'
      )


    if (!card) return


    // Simpan posisi card
    // untuk kebutuhan animasi close nanti

    sourceRef.current =
      card.getBoundingClientRect()


    console.log(
      'OPEN PROJECT:',
      project.title
    )


    setSelectedProject(project)

  }


  // =========================
  // CLOSE PROJECT
  // =========================

const handleCloseProject = () => {

  if (!sourceRef.current) {
    setIsClosing(true)

    setTimeout(() => {
      setSelectedProject(null)
      setIsClosing(false)
    }, 240)

    return
  }


  const source = sourceRef.current

  const card =
    document.querySelector(
      '.work-floating-card'
    )

  if (!card) return


  const current =
    card.getBoundingClientRect()


  const x =
    source.left +
    source.width / 2 -
    (current.left +
      current.width / 2)


  const y =
    source.top +
    source.height / 2 -
    (current.top +
      current.height / 2)


  const scale =
    Math.min(
      source.width / current.width,
      source.height / current.height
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


  setIsClosing(true)


  setTimeout(() => {

    setSelectedProject(null)

    setIsClosing(false)

    sourceRef.current = null

  }, 240)

}


  // =========================
  // RENDER
  // =========================

  return (

    <>

      {/* =================================
          SELECTED WORK SECTION
      ================================= */}

      <section
        id="work"
        ref={sectionRef}
        className={`selected-work ${
          sectionVisible
            ? 'is-visible'
            : ''
        }`}
      >


        {/* =========================
            HEADER
        ========================= */}

        <div className="work-header">

          <div>

            <span className="work-eyebrow">
              SELECTED WORK
            </span>

          </div>


          <span className="work-count">
            12 PROJECTS
          </span>

        </div>


        {/* =========================
            INTRO
        ========================= */}

        <div className="work-intro">


          <div className="work-title-mask">

            <h2>

              KREATIF

              <br />

              YANG

              <br />

              TERLIHAT

              <span className="red-dot">
                .
              </span>

            </h2>

          </div>


          <div className="work-description-mask">

            <p>

              Mengubah ide kreatif menjadi nyata, terlihat, 
              dan membantu bisnis Anda lebih mudah dikenali.

            </p>

          </div>


        </div>


        {/* =========================
            SLIDER
        ========================= */}

        <div
          className="work-slider"
          ref={sliderRef}

          onPointerEnter={
            handlePointerEnter
          }

          onPointerLeave={
            handlePointerLeave
          }

          onPointerDown={
            handlePointerDown
          }

          onPointerMove={
            handlePointerMove
          }

          onPointerUp={
            handlePointerUp
          }
        >


          <div
            className="work-track"
            ref={trackRef}
          >


            {sliderProjects.map(
              (project, index) => (

                <article
                  className={`work-card work-card-${project.id}`}
                  key={`${project.id}-${index}`}
                >


                  {/* =========================
                      IMAGE
                  ========================= */}

                  <div
                    className="work-image-wrapper">

                    <img
                      src={project.image}
                      alt={project.title}

                      className="work-image"

                      draggable="false"
                    />


                    <div className="work-overlay">

                      <span>
                        {project.id}
                      </span>

                      <span>
                        {project.category}
                      </span>

                    </div>

                  </div>


                  {/* =========================
                      INFO
                  ========================= */}

                  <div className="work-info">

                    <h3>
                      {project.title}
                    </h3>

                    <span>
                      {project.category}
                    </span>

                  </div>


                </article>

              )
            )}


          </div>


        </div>


        {/* =========================
            FOOTER
        ========================= */}

        <div className="work-footer">

          <span>
            SCROLL / DRAG
          </span>

          <span>
            01 — 05
          </span>

        </div>


      </section>


      {/* =================================
          FLOATING PROJECT
          RENDERED DIRECTLY TO BODY
      ================================= */}

      {selectedProject &&

        createPortal(

          <div
            className={`work-floating ${
              isClosing
                ? 'is-closing'
                : ''
            }`}

            onClick={() => {

              if (ignoreNextFloatingClick.current) {
                return
              }

              handleCloseProject()

              }}
          >


            <div className="work-floating-entry">


              <div
                className="work-floating-card"

                onClick={(e) =>
                  e.stopPropagation()
                }
              >


                {/* =========================
                    FLOATING IMAGE
                ========================= */}

                <div className="work-floating-image">


                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                  />


                  {/* CLOSE BUTTON */}

                  <button
                    type="button"

                    className="work-floating-close"

                    onClick={
                      handleCloseProject
                    }
                  >

                    ×

                  </button>


                </div>


                {/* =========================
                    FLOATING INFO
                ========================= */}

                <div className="work-floating-info">

                  <span>
                    {selectedProject.id}
                  </span>


                  <h3>
                    {selectedProject.title}
                  </h3>


                  <span>
                    {selectedProject.category}
                  </span>

                </div>


              </div>


            </div>


          </div>,

          document.body

        )}

    </>

  )

}


export default SelectedWork
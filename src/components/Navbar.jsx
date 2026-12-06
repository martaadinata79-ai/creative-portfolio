import './Navbar.css'
import { useEffect } from 'react'

function Navbar({ menuOpen, setMenuOpen }) {

  // LOCK SCROLL SAAT MENU TERBUKA
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])


  const menuItems = [
    { number: '01', label: 'HOME', target: 'home' },
    { number: '02', label: 'WORK', target: 'work' },
    { number: '03', label: 'SERVICES', target: 'services' },
    { number: '04', label: 'HOW WE WORK', target: 'how'},
    { number: '05', label: 'WORK GALLERY', target: 'work-gallery' },
    { number: '06', label: 'CONTACT', target: 'cta' },
  ]


  const handleMenuClick = (target) => {
    setMenuOpen(false)

    document.getElementById(target)?.scrollIntoView({
      behavior: 'smooth',
    })
  }


  return (
    <>
      <nav className="navbar">

        <button
          className="navbar-logo"
          onClick={() => handleMenuClick('home')}
        >
          JEJAK STICKER
        </button>


        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <span>
            {menuOpen ? 'CLOSE' : 'MENU'}
          </span>

          {menuOpen && (
            <span className="close-icon">
              <span></span>
              <span></span>
            </span>
          )}
        </button>

      </nav>


      <div className={`menu-overlay ${menuOpen ? 'open' : ''}`}>

        <div className="menu-list">

          {menuItems.map((item) => (
            <button
              key={item.number}
              className="menu-item"
              onClick={() => handleMenuClick(item.target)}
            >

              <span className="menu-number">
                {item.number}
              </span>

              <span className="menu-label">
                {item.label}
              </span>

            </button>
          ))}

        </div>

      </div>
    </>
  )
}

export default Navbar
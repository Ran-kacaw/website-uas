import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react'

const NAV_ITEMS = [
  { label: 'Ferrari dan Tifosi', target: 'ferrari' },
  { label: 'Monza', target: 'monza' },
  { label: 'Ferrari Museum', target: 'museum' },
  { label: 'Motor Valley', target: 'motor-valley' },
  { label: 'Referensi', target: 'references' },
]

// Garis progres tipis di paling atas halaman; digerakkan Motion, bukan listener manual.
function ScrollProgressLine() {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.3 })
  return <m.div className="scroll-progress" style={{ scaleX: smoothProgress }} aria-hidden="true" />
}

// Navigasi minimal (§10). Tidak ada logo: hanya tanda teks ITALIA.
// Sembunyi saat scroll turun, muncul solid saat scroll naik (diatur startPageAnimations).
export function Navbar({
  onNavigate,
  onToggleMotion,
  motionEnabled,
  isMenuOpen,
  onOpenMenu,
  onCloseMenu,
}) {
  const { scrollY } = useScroll()
  const [showBackToTop, setShowBackToTop] = useState(false)
  const drawerRef = useRef(null)

  useMotionValueEvent(scrollY, 'change', (value) => {
    setShowBackToTop(value > window.innerHeight * 0.9)
  })

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onCloseMenu()

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll('a, button')
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    const firstLink = drawerRef.current && drawerRef.current.querySelector('a, button')
    if (firstLink) firstLink.focus()

    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen, onCloseMenu])

  return (
    <LazyMotion features={domAnimation}>
      <ScrollProgressLine />

      <header className="navbar is-at-top" data-navbar>
        <a className="navbar__mark" href="#hero" onClick={(event) => { event.preventDefault(); onNavigate('hero') }}>
          Italia
        </a>

        <nav aria-label="Navigasi utama">
          <ul className="navbar__links">
            {NAV_ITEMS.map((item) => (
              <li key={item.target}>
                <m.a
                  className="navbar__link"
                  href={`#${item.target}`}
                  whileHover={{ y: -1 }}
                  whileTap={{ y: 0 }}
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigate(item.target)
                  }}
                >
                  {item.label}
                </m.a>
              </li>
            ))}
          </ul>
        </nav>

        <span className="navbar__divider" aria-hidden="true" />

        <button
          type="button"
          className="navbar__control"
          aria-pressed={!motionEnabled}
          onClick={onToggleMotion}
        >
          Pause motion
        </button>

        <button
          type="button"
          className={`navbar__back-to-top ${showBackToTop ? 'is-visible' : ''}`}
          aria-label="Ke atas"
          onClick={() => onNavigate('hero')}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M6 10V2M6 2L2 6M6 2L10 6" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>

        <button type="button" className="navbar__menu-button" onClick={onOpenMenu} aria-expanded={isMenuOpen}>
          Menu
        </button>
      </header>

      <AnimatePresence>
        {isMenuOpen ? (
          <m.div
            className="menu-drawer"
            ref={drawerRef}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigasi utama"
          >
            <button type="button" className="menu-drawer__close" onClick={onCloseMenu} aria-label="Tutup">
              <span aria-hidden="true">×</span>
            </button>

            {NAV_ITEMS.map((item) => (
              <m.button
                type="button"
                className="menu-drawer__link"
                key={item.target}
                whileTap={{ x: 4 }}
                onClick={() => onNavigate(item.target)}
              >
                {item.label}
              </m.button>
            ))}
          </m.div>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  )
}

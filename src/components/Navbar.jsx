import { useState, useEffect } from 'react'

export default function Navbar({ hotmartUrl }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark/95 backdrop-blur-md border-b border-dark-border shadow-[0_4px_32px_rgba(0,0,0,0.4)]'
          : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Navegación principal"
    >
      <div className="container-max mx-auto px-4 py-4 flex items-center justify-between">
        <div className="font-serif font-bold text-xl">
          <span className="gradient-text">DEF</span>
          <span className="text-text-faint text-xs ml-2 hidden sm:inline">Desbloqueo Emocional</span>
        </div>

        <a
          href={hotmartUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold py-2.5 px-6 text-sm font-bold"
        >
          Quiero Desbloquearme
        </a>
      </div>
    </nav>
  )
}

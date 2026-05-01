import { useState, useEffect, useRef } from 'react'

const PURCHASES = [
  { name: 'María F.', city: 'Bogotá', country: 'Colombia' },
  { name: 'Carlos M.', city: 'Ciudad de México', country: 'México' },
  { name: 'Ana R.', city: 'Buenos Aires', country: 'Argentina' },
  { name: 'Diego L.', city: 'Lima', country: 'Perú' },
  { name: 'Sofía V.', city: 'Santiago', country: 'Chile' },
  { name: 'Andrés P.', city: 'Medellín', country: 'Colombia' },
  { name: 'Valentina C.', city: 'Caracas', country: 'Venezuela' },
  { name: 'Luis H.', city: 'Quito', country: 'Ecuador' },
  { name: 'Camila T.', city: 'Montevideo', country: 'Uruguay' },
  { name: 'Miguel Á.', city: 'Madrid', country: 'España' },
  { name: 'Fernanda G.', city: 'São Paulo', country: 'Brasil' },
  { name: 'Roberto S.', city: 'Guadalajara', country: 'México' },
  { name: 'Paola N.', city: 'Cali', country: 'Colombia' },
  { name: 'Javier O.', city: 'La Paz', country: 'Bolivia' },
  { name: 'Isabel M.', city: 'Asunción', country: 'Paraguay' },
]

const INTERVALS = [3000, 4000, 6000, 7000]

function getRandomInterval() {
  return INTERVALS[Math.floor(Math.random() * INTERVALS.length)]
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function SocialProof() {
  const [visible, setVisible] = useState(false)
  const [current, setCurrent] = useState(null)
  const [dismissed, setDismissed] = useState(false)
  const queueRef = useRef([])
  const timerRef = useRef(null)
  const hideTimerRef = useRef(null)

  const showNext = () => {
    if (dismissed) return

    if (queueRef.current.length === 0) {
      queueRef.current = shuffle(PURCHASES)
    }
    const next = queueRef.current.shift()
    setCurrent(next)
    setVisible(true)

    // Auto-hide after 4s
    clearTimeout(hideTimerRef.current)
    hideTimerRef.current = setTimeout(() => {
      setVisible(false)
      // Schedule next
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(showNext, getRandomInterval())
    }, 4000)
  }

  useEffect(() => {
    queueRef.current = shuffle(PURCHASES)
    // First notification after initial delay
    timerRef.current = setTimeout(showNext, getRandomInterval())

    return () => {
      clearTimeout(timerRef.current)
      clearTimeout(hideTimerRef.current)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const handleDismiss = () => {
    setDismissed(true)
    setVisible(false)
    clearTimeout(timerRef.current)
    clearTimeout(hideTimerRef.current)
  }

  if (dismissed || !current) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Notificación de compra reciente"
      className={`fixed bottom-6 left-4 z-50 transition-all duration-500 ease-out ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <div className="flex items-center gap-3 bg-dark-card border border-dark-border rounded-2xl px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.5)] max-w-xs w-full">
        {/* Hotmart H logo */}
        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#FF4D00] flex items-center justify-center shadow-[0_0_12px_rgba(255,77,0,0.4)]">
          <span className="text-white font-black text-lg leading-none select-none">H</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className="text-text-primary text-sm font-semibold leading-tight truncate">
            {current.name} acaba de comprar
          </p>
          <p className="text-text-faint text-xs mt-0.5 truncate">
            {current.city}, {current.country}
          </p>
          <div className="flex items-center gap-1 mt-1">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" aria-hidden="true" />
            <span className="text-green-400 text-xs font-medium">hace unos momentos</span>
          </div>
        </div>

        {/* Dismiss */}
        <button
          onClick={handleDismiss}
          className="flex-shrink-0 text-text-faint hover:text-text-muted transition-colors duration-150 cursor-pointer p-1 -mr-1"
          aria-label="Cerrar notificación"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}

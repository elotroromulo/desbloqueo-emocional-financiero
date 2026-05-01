import ParticleField from './ParticleField'

function CheckIcon() {
  return (
    <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Three.js particle background */}
      <ParticleField />

      {/* Ambient glow layers */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 20% 80%, rgba(245,158,11,0.06) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-dark to-transparent pointer-events-none" aria-hidden="true" />

      {/* Main content */}
      <div className="relative z-10 container-max mx-auto px-4 text-center pt-16 pb-16">
        {/* Social proof badge */}
        <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 mb-8">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" aria-hidden="true" />
          <span className="text-sm text-text-muted font-medium">
            +2,847 personas ya desbloquearon su abundancia
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-text-primary leading-[1.1] mb-6 max-w-5xl mx-auto">
          ¿Por qué{' '}
          <em className="gradient-text not-italic">saboteas tu dinero</em>
          <br />
          sin poder evitarlo?
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl md:text-2xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          Descubre y libera los{' '}
          <strong className="text-text-primary">bloqueos emocionales</strong> que
          impiden tu prosperidad — una guía de transformación completa por solo{' '}
          <strong className="gradient-text-gold">$12 USD</strong>
        </p>

        {/* VSL Video placeholder */}
        <div className="relative mx-auto max-w-3xl mb-10">
          <div className="relative rounded-2xl overflow-hidden border border-primary/20 shadow-[0_0_60px_rgba(124,58,237,0.15)] bg-dark-card aspect-video flex items-center justify-center group cursor-pointer">
            {/* Glow behind */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.08) 0%, transparent 70%)' }}
              aria-hidden="true"
            />
            {/* Play icon */}
            <div className="relative z-10 flex flex-col items-center gap-4 select-none">
              <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center group-hover:bg-primary/30 group-hover:border-primary/70 transition-all duration-300">
                <svg className="w-9 h-9 text-primary-light ml-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <span className="text-text-faint text-sm tracking-widest uppercase font-medium">
                Video VSL — próximamente
              </span>
            </div>
            {/* Corner label */}
            <div className="absolute top-4 left-4 bg-dark/80 border border-dark-border rounded-lg px-3 py-1.5 text-xs text-text-faint font-mono">
              VSL_PLACEHOLDER
            </div>
          </div>
        </div>

        {/* Trust signals row */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-text-muted">
          <span className="flex items-center gap-2">
            <CheckIcon />
            Garantía 7 días sin preguntas
          </span>
          <span className="flex items-center gap-2">
            <CheckIcon />
            Acceso inmediato al comprar
          </span>
          <span className="flex items-center gap-2">
            <CheckIcon />
            Pago seguro vía Hotmart
          </span>
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 flex flex-col items-center gap-2 text-text-faint animate-bounce">
          <span className="text-xs tracking-widest uppercase">Descubre más</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  )
}

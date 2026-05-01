import ParticleField from './ParticleField'

export default function FinalCTA({ hotmartUrl }) {
  return (
    <section className="relative section-padding overflow-hidden" id="accion">
      {/* Particle bg */}
      <ParticleField />

      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(124,58,237,0.20) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-dark/60 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 container-max mx-auto text-center">
        {/* Urgency */}
        <div className="inline-flex items-center gap-2 bg-gold/15 border border-gold/30 rounded-full px-4 py-2 mb-8">
          <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
          </svg>
          <span className="text-gold text-sm font-medium">
            Precio especial por tiempo limitado
          </span>
        </div>

        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-black text-text-primary leading-tight mb-6 max-w-4xl mx-auto">
          Cada día que esperas es{' '}
          <span className="gradient-text">otro día</span> con los mismos
          bloqueos
        </h2>

        <p className="section-sub max-w-2xl mx-auto mb-10">
          No necesitas más información. Necesitas dar el primer paso. Por{' '}
          <strong className="text-gold">$12 USD</strong> y con garantía total
          de 7 días, el único riesgo es no intentarlo.
        </p>

        {/* CTA button */}
        <a
          href={hotmartUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold text-xl py-6 px-12 inline-block shadow-[0_0_60px_rgba(245,158,11,0.4)] mb-6"
        >
          SÍ, QUIERO DESBLOQUEARME AHORA &rarr;
        </a>

        {/* Price reminder */}
        <p className="text-text-muted text-sm mb-8">
          Solo <strong className="text-gold">$12 USD</strong> · Pago único · Acceso permanente · Garantía 7 días
        </p>

        {/* Final trust row */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {[
            { icon: 'shield', label: 'Pago 100% seguro' },
            { icon: 'lightning', label: 'Acceso inmediato' },
            { icon: 'refresh', label: 'Garantía 7 días' },
            { icon: 'users', label: '+2,847 transformados' },
          ].map((item, i) => {
            const icons = {
              shield: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              ),
              lightning: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              ),
              refresh: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              ),
              users: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              ),
            }
            return (
              <div key={i} className="flex items-center gap-2 text-sm text-text-muted">
                <svg className="w-4 h-4 text-primary-light" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  {icons[item.icon]}
                </svg>
                {item.label}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

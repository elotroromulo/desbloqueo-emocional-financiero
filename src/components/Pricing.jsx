const includes = [
  'Guía completa Desbloqueo Emocional Financiero (PDF)',
  '6 módulos de transformación profunda',
  'Test de autodiagnóstico de bloqueos',
  'Técnicas EFT, respiración y visualización guiada',
  'Plan de acción emocional-financiero 30 días',
  'BONUS: Meditación "Imán de Abundancia" (audio 18 min)',
  'BONUS: Diario de Transformación Financiera (plantilla)',
  'Acceso inmediato y permanente',
  'Garantía total de 7 días',
]

function HotmartBadge() {
  return (
    <div className="flex items-center justify-center gap-2 text-xs text-text-faint mt-4">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
      Pago 100% seguro vía Hotmart · Acepta tarjetas, PayPal y transferencias
    </div>
  )
}

export default function Pricing({ hotmartUrl }) {
  return (
    <section className="section-padding bg-dark relative overflow-hidden" id="precio">
      {/* Glow bg */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="container-max mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">
            Oferta especial
          </span>
          <h2 className="section-title mt-3 mb-4">
            Tu inversión en{' '}
            <span className="gradient-text">libertad emocional</span>
          </h2>
          <p className="section-sub max-w-xl mx-auto">
            Menos de lo que gastas en un café al mes para cambiar tu relación
            con el dinero de por vida.
          </p>
        </div>

        {/* Pricing card */}
        <div className="max-w-lg mx-auto">
          <div className="relative card-glass border-gold/30 p-8 md:p-10 shadow-[0_0_60px_rgba(245,158,11,0.12)]">
            {/* Most popular label */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gold to-gold-light text-dark text-xs font-black uppercase tracking-widest px-5 py-2 rounded-full shadow-lg">
              Acceso Completo
            </div>

            {/* Price */}
            <div className="text-center mb-8 pt-2">
              <div className="text-text-faint text-sm line-through mb-1">Valor real: $46 USD</div>
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-text-muted text-2xl font-serif">USD</span>
                <span className="text-7xl font-serif font-black gradient-text-gold leading-none">12</span>
              </div>
              <div className="text-text-muted text-sm mt-2">Pago único · Sin suscripción</div>
            </div>

            {/* Includes list */}
            <ul className="space-y-3 mb-8">
              {includes.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className={item.startsWith('BONUS') ? 'text-gold' : 'text-text-muted'}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <a
              href={hotmartUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full text-lg py-5 px-8 block shadow-[0_0_40px_rgba(245,158,11,0.4)]"
            >
              QUIERO MI ACCESO AHORA &rarr;
            </a>

            <HotmartBadge />

            {/* Guarantee mini */}
            <div className="mt-6 flex items-center gap-3 justify-center text-sm text-text-muted">
              <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Garantía 7 días · Devolución total sin preguntas
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

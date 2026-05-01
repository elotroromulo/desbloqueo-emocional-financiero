export default function Guarantee() {
  return (
    <section className="section-padding bg-dark-surface" id="garantia">
      <div className="container-max mx-auto">
        <div className="max-w-3xl mx-auto">
          <div className="relative card-glass border-green-500/20 p-8 md:p-12 text-center overflow-hidden">
            {/* Background shield glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at 50% 0%, rgba(16,185,129,0.08) 0%, transparent 60%)',
              }}
              aria-hidden="true"
            />

            {/* Shield icon */}
            <div className="relative inline-flex w-24 h-24 mx-auto mb-6 items-center justify-center">
              <div className="absolute inset-0 bg-green-500/10 rounded-full animate-pulse-slow" />
              <svg
                className="w-14 h-14 text-green-400 relative z-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>

            {/* Headline */}
            <h2 className="font-serif text-3xl md:text-4xl font-black text-text-primary mb-4">
              Garantía Total de{' '}
              <span className="text-green-400">7 Días</span>
            </h2>

            <p className="section-sub max-w-xl mx-auto mb-6">
              Si en los primeros 7 días no sientes ningún cambio en tu relación
              con el dinero, no avanzaste ni una página, o simplemente no es lo
              que esperabas:
            </p>

            <div className="card-dark p-6 mb-6 border-green-500/20">
              <p className="text-text-primary text-lg md:text-xl font-semibold leading-relaxed">
                Te devolvemos el <strong className="text-green-400">100% de tu inversión</strong>.
                Sin preguntas. Sin formularios complicados.
                Sin complicaciones de ningún tipo.
              </p>
            </div>

            <p className="text-text-muted text-sm">
              La garantía se gestiona directamente a través de Hotmart, la
              plataforma más segura y confiable de Latinoamérica para
              infoproductos. Tu dinero está 100% protegido.
            </p>

            {/* Risk reversal statement */}
            <div className="mt-8 inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-5 py-2.5">
              <svg className="w-4 h-4 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-green-300 text-sm font-semibold">
                Riesgo cero para ti — todo el riesgo lo asumimos nosotros
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

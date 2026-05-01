const benefits = [
  'Identificar exactamente cuáles son tus bloqueos emocionales con el dinero',
  'Entender el origen de tus patrones financieros destructivos',
  'Aplicar técnicas probadas de liberación emocional (EFT, reprogramación, visualización)',
  'Reemplazar creencias limitantes por una nueva identidad de abundancia',
  'Crear hábitos emocionales que atraigan — no repelan — el dinero',
]

function StarIcon() {
  return (
    <svg className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}

export default function SolutionSection() {
  return (
    <section className="section-padding bg-dark-surface relative overflow-hidden" id="solucion">
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="container-max mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: visual */}
          <div className="flex justify-center order-2 lg:order-1">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-spin-slow" />
              {/* Middle ring */}
              <div
                className="absolute inset-6 rounded-full border border-gold/20"
                style={{ animation: 'spin 8s linear infinite reverse' }}
              />
              {/* Core glow */}
              <div className="absolute inset-10 rounded-full bg-gradient-to-br from-primary/30 to-gold/10 animate-glow-pulse flex items-center justify-center backdrop-blur-sm">
                <div className="text-center p-4">
                  <div className="text-5xl md:text-6xl font-serif font-black gradient-text-gold">DEF</div>
                  <div className="text-xs text-text-muted mt-1 tracking-wider uppercase">Desbloqueo Emocional</div>
                </div>
              </div>
              {/* Orbiting dots */}
              {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 rounded-full"
                  style={{
                    top: `calc(50% - 6px + ${Math.sin((deg * Math.PI) / 180) * 46}%)`,
                    left: `calc(50% - 6px + ${Math.cos((deg * Math.PI) / 180) * 46}%)`,
                    background: i % 2 === 0 ? '#7C3AED' : '#F59E0B',
                    boxShadow: `0 0 8px ${i % 2 === 0 ? '#7C3AED' : '#F59E0B'}`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right: copy */}
          <div className="order-1 lg:order-2">
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">
              La solución
            </span>
            <h2 className="section-title mt-3 mb-6">
              Desbloqueo Emocional{' '}
              <span className="gradient-text">Financiero</span>
            </h2>
            <p className="section-sub mb-8">
              Una guía de transformación profunda que trabaja directamente en la
              raíz del problema: tu{' '}
              <strong className="text-text-primary">
                relación emocional con el dinero
              </strong>
              . No más estrategias que funcionan para otros pero no para ti.
            </p>

            <ul className="space-y-4 mb-8">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3 text-text-muted">
                  <StarIcon />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="card-glass p-5 border-primary/20">
              <p className="text-text-muted text-sm">
                <strong className="text-primary-light">Resultado esperado:</strong>{' '}
                Al finalizar la guía tendrás claridad sobre tus patrones,
                herramientas concretas de liberación y un plan emocional-financiero
                personalizado de 30 días.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

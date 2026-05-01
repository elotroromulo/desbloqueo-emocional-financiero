const credentials = [
  'Especialista en Psicología Financiera certificada',
  'Formación en EFT (Tapping) y técnicas de liberación emocional',
  'Más de 8 años trabajando con bloqueos emocionales y dinero',
  'Ha acompañado a más de 5,000 personas en su transformación financiera',
  'Conferencista internacional en bienestar emocional y prosperidad',
]

export default function Author() {
  return (
    <section className="section-padding bg-dark-surface" id="autora">
      <div className="container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Avatar / visual */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-primary/20 to-gold/10 blur-2xl" aria-hidden="true" />
              {/* Avatar circle */}
              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-dark-card to-dark-border border-2 border-primary/30 flex items-center justify-center overflow-hidden">
                <div className="text-center p-6">
                  <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-2xl font-serif font-black text-white">
                    JH
                  </div>
                  <p className="font-serif text-xl font-bold text-text-primary">Jhonatán</p>
                  <p className="text-text-muted text-xs mt-1">Creador de DEF</p>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-2 -right-2 bg-gold text-dark text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                8+ años de experiencia
              </div>
            </div>
          </div>

          {/* Copy */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">
              Quién está detrás de DEF
            </span>
            <h2 className="section-title mt-3 mb-4">
              Un camino que{' '}
              <span className="gradient-text">yo también recorrí</span>
            </h2>

            <p className="text-text-muted leading-relaxed mb-4">
              Durante años gané dinero y lo perdí sin entender por qué. Seguí
              todos los consejos financieros pero algo en mí siempre saboteaba
              el progreso. Hasta que descubrí que el problema no era financiero
              — era emocional.
            </p>
            <p className="text-text-muted leading-relaxed mb-6">
              Después de años de formación y trabajo personal, desarrollé un
              método que combina psicología, neurociencia y técnicas de
              liberación emocional para ayudarte a sanar tu relación con el
              dinero desde la raíz.
            </p>

            <ul className="space-y-3">
              {credentials.map((c, i) => (
                <li key={i} className="flex items-center gap-3 text-text-muted text-sm">
                  <span className="w-5 h-5 rounded-full bg-primary/20 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-3 h-3 text-primary-light" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

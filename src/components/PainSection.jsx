const pains = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Ganas dinero, pero nunca es suficiente',
    desc: 'Cada vez que empiezas a avanzar económicamente, algo siempre aparece para dejarte en cero. No es mala suerte — es autosabotaje emocional.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Sabes qué hacer, pero no lo haces',
    desc: 'Tienes el conocimiento financiero, has leído los libros, seguiste los consejos — pero hay algo que te impide actuar. Eso es un bloqueo emocional.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: 'El dinero te genera culpa, miedo o vergüenza',
    desc: 'Pedir lo que mereces se siente incómodo. Cobrar más genera culpa. Gastar en ti mismo produce ansiedad. Estas emociones tienen un origen — y una solución.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Comparas tu progreso y siempre pierdes',
    desc: 'Ves a otros prosperar mientras tú te quedas estancado. No es que ellos sean más inteligentes — es que ellos no cargan con los mismos bloqueos emocionales que tú.',
  },
]

export default function PainSection() {
  return (
    <section className="section-padding bg-dark relative" id="problema">
      <div className="divider-glow" />
      <div className="container-max mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">
            ¿Te suena familiar?
          </span>
          <h2 className="section-title mt-3 mb-4">
            El dinero no es el{' '}
            <span className="gradient-text">verdadero problema</span>
          </h2>
          <p className="section-sub max-w-2xl mx-auto">
            Si alguna de estas situaciones resuena contigo, no es tu culpa —
            es tu programación emocional trabajando en tu contra.
          </p>
        </div>

        {/* Pain cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pains.map((pain, i) => (
            <div
              key={i}
              className="card-glass p-6 md:p-8 flex gap-5 group hover:border-primary/30 transition-colors duration-300 cursor-default"
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center text-primary-light group-hover:bg-primary/30 transition-colors duration-200">
                {pain.icon}
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-text-primary mb-2">
                  {pain.title}
                </h3>
                <p className="text-text-muted leading-relaxed text-sm md:text-base">
                  {pain.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom agitation */}
        <div className="mt-16 text-center max-w-3xl mx-auto">
          <div className="card-glass p-8 border-primary/20">
            <p className="font-serif text-2xl md:text-3xl text-text-primary font-bold leading-relaxed">
              "El dinero no llega porque tus emociones lo{' '}
              <span className="gradient-text">rechazan</span> antes de que
              puedas tomarlo."
            </p>
            <p className="mt-4 text-text-muted">
              — El patrón más silencioso y costoso que existe
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

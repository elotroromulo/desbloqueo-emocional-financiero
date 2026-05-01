const testimonials = [
  {
    name: 'María Fernández',
    age: '34 años · Colombia',
    avatar: 'MF',
    color: '#7C3AED',
    stars: 5,
    before: 'Ganaba bien pero siempre terminaba el mes en cero y no entendía por qué.',
    after:
      'En el módulo 2 tuve un momento de claridad total — vi exactamente cómo la culpa que heredé de mi familia me hacía gastar compulsivamente. A la semana tenía $200 ahorrados por primera vez en años.',
    result: 'Ahorra $200/mes por primera vez',
  },
  {
    name: 'Carlos Mendoza',
    age: '28 años · México',
    avatar: 'CM',
    color: '#F59E0B',
    stars: 5,
    before: 'Sabía teoría financiera de memoria pero nunca podía aplicarla.',
    after:
      'El tapping del módulo 3 me pareció raro al principio, pero después de 3 sesiones sentí algo liberarse en el pecho. Ese mismo día abrí mi cuenta de inversión. Simple, directo, poderoso.',
    result: 'Abrió su primera cuenta de inversión',
  },
  {
    name: 'Ana Sofía Reyes',
    age: '41 años · Argentina',
    avatar: 'AR',
    color: '#10B981',
    stars: 5,
    before: 'El miedo a pedir lo que valía me hacía cobrar muy barato en mi negocio.',
    after:
      'La meditación bonus la escuché 7 días seguidos. No sé cómo explicarlo pero el miedo a cobrar más simplemente desapareció. Subí mis precios 40% y mis clientes siguieron pagando.',
    result: 'Subió precios 40% en su negocio',
  },
  {
    name: 'Diego Ramírez',
    age: '25 años · Perú',
    avatar: 'DR',
    color: '#A78BFA',
    stars: 5,
    before: 'Cada vez que empezaba a ganar más, algo fallaba y volvía a cero.',
    after:
      'El módulo 5 sobre identidad financiera cambió todo. Entendí que yo no me "sentía merecedor" de prosperar. Ese fue el bloqueo de toda mi vida. Ahora lo veo diferente y actúo diferente.',
    result: 'Rompió el ciclo de autosabotaje',
  },
]

function StarIcon() {
  return (
    <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}

export default function Testimonials() {
  return (
    <section className="section-padding bg-dark" id="testimonios">
      <div className="container-max mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">
            Resultados reales
          </span>
          <h2 className="section-title mt-3 mb-4">
            Personas que ya{' '}
            <span className="gradient-text">desbloquearon</span> su abundancia
          </h2>
          <p className="section-sub max-w-xl mx-auto">
            Más de 2,847 personas han completado la guía. Estos son algunos de
            sus resultados.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="card-dark p-6 md:p-8 flex flex-col gap-4 cursor-default hover:border-white/15 transition-colors duration-300"
            >
              {/* Stars */}
              <div className="flex gap-0.5" aria-label={`${t.stars} de 5 estrellas`}>
                {Array.from({ length: t.stars }).map((_, si) => (
                  <StarIcon key={si} />
                ))}
              </div>

              {/* Before/After */}
              <div className="space-y-3">
                <div className="text-sm">
                  <span className="text-text-faint font-medium uppercase text-xs tracking-wider">
                    Antes:
                  </span>
                  <p className="text-text-muted italic mt-1">"{t.before}"</p>
                </div>
                <div className="text-sm">
                  <span className="text-primary-light font-medium uppercase text-xs tracking-wider">
                    Después:
                  </span>
                  <p className="text-text-primary mt-1">"{t.after}"</p>
                </div>
              </div>

              {/* Result badge */}
              <div
                className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full self-start"
                style={{
                  backgroundColor: `${t.color}20`,
                  color: t.color,
                  border: `1px solid ${t.color}40`,
                }}
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {t.result}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/5">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                  style={{ backgroundColor: `${t.color}50`, border: `1px solid ${t.color}60` }}
                  aria-hidden="true"
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-text-primary text-sm font-semibold">{t.name}</p>
                  <p className="text-text-faint text-xs">{t.age}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { num: '2,847+', label: 'Personas transformadas' },
            { num: '4.9/5', label: 'Calificación promedio' },
            { num: '7 días', label: 'Para ver cambios' },
            { num: '98%', label: 'Recomienda la guía' },
          ].map((s, i) => (
            <div key={i} className="card-glass p-5 text-center">
              <div className="font-serif text-2xl md:text-3xl font-black gradient-text-gold mb-1">
                {s.num}
              </div>
              <div className="text-text-muted text-xs">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

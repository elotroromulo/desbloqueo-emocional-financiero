const modules = [
  {
    num: '01',
    title: 'Diagnóstico de tus Bloqueos',
    desc: 'Test de auto-diagnóstico para identificar exactamente qué emociones están bloqueando tu flujo de dinero. Claridad total desde el primer día.',
    tag: 'Fundación',
  },
  {
    num: '02',
    title: 'Las 7 Emociones que Bloquean el Dinero',
    desc: 'Miedo, culpa, vergüenza, rabia, tristeza, trauma y desconfianza — cómo cada una afecta tus decisiones financieras y cómo reconocerlas en ti.',
    tag: 'Diagnóstico',
  },
  {
    num: '03',
    title: 'Técnicas de Liberación Emocional',
    desc: 'EFT (Tapping), respiración consciente y visualización guiada. Herramientas probadas para soltar la carga emocional acumulada sobre el dinero.',
    tag: 'Herramientas',
  },
  {
    num: '04',
    title: 'Reprogramación de Creencias Limitantes',
    desc: 'Identifica las historias que te contaste sobre el dinero desde la infancia y reemplázalas con creencias que generan abundancia real.',
    tag: 'Transformación',
  },
  {
    num: '05',
    title: 'Tu Nueva Identidad Financiera',
    desc: 'Construye la identidad de una persona próspera desde adentro hacia afuera. El dinero sigue a la identidad, no al esfuerzo.',
    tag: 'Identidad',
  },
  {
    num: '06',
    title: 'Plan de Acción 30 Días',
    desc: 'Rutina diaria emocional-financiera de 20 minutos para consolidar los cambios y crear hábitos que sostengan tu nueva relación con el dinero.',
    tag: 'Acción',
  },
]

const bonuses = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      </svg>
    ),
    title: 'BONUS: Meditación "Imán de Abundancia"',
    desc: 'Audio guiado de 18 minutos para reprogramar tu mente subconsciente hacia la prosperidad. Úsala cada mañana por 7 días.',
    value: 'Valor: $15',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'BONUS: Diario de Transformación Financiera',
    desc: 'Plantilla de journaling para los 30 días de práctica. Prompts específicos para procesar emociones y rastrear tu evolución.',
    value: 'Valor: $9',
  },
]

export default function WhatInside() {
  return (
    <section className="section-padding bg-dark relative" id="contenido">
      <div className="container-max mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">
            Qué incluye
          </span>
          <h2 className="section-title mt-3 mb-4">
            Todo lo que obtienes por{' '}
            <span className="gradient-text-gold">$12 USD</span>
          </h2>
          <p className="section-sub max-w-2xl mx-auto">
            6 módulos de transformación profunda + 2 bonuses exclusivos para
            acelerar tu resultado.
          </p>
        </div>

        {/* Modules grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {modules.map((mod, i) => (
            <div
              key={i}
              className="card-dark p-6 group hover:border-primary/40 transition-all duration-300 cursor-default hover:shadow-[0_0_24px_rgba(124,58,237,0.12)]"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl font-serif font-black text-primary/25 group-hover:text-primary/40 transition-colors duration-200">
                  {mod.num}
                </span>
                <span className="text-xs bg-primary/20 text-primary-light px-2 py-1 rounded-full font-medium">
                  {mod.tag}
                </span>
              </div>
              <h3 className="font-serif text-lg font-bold text-text-primary mb-2">
                {mod.title}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">{mod.desc}</p>
            </div>
          ))}
        </div>

        {/* Bonuses */}
        <div className="mb-6 text-center">
          <span className="text-gold font-semibold text-sm uppercase tracking-widest">
            Bonuses incluidos — sin costo adicional
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {bonuses.map((b, i) => (
            <div
              key={i}
              className="relative card-glass p-6 border-gold/20 flex gap-5 group hover:border-gold/40 transition-colors duration-300 cursor-default overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.06) 0%, transparent 70%)',
                }}
                aria-hidden="true"
              />
              <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gold/15 flex items-center justify-center text-gold">
                {b.icon}
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-text-primary mb-1">
                  {b.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed mb-2">
                  {b.desc}
                </p>
                <span className="text-xs text-gold/70 font-medium">{b.value}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Value stack summary */}
        <div className="mt-10 card-glass p-6 md:p-8 border-primary/20 text-center">
          <p className="text-text-muted text-sm mb-3">Valor total del paquete completo</p>
          <div className="flex items-center justify-center gap-4">
            <span className="text-3xl text-text-faint line-through font-bold">$46 USD</span>
            <span className="text-5xl font-serif font-black gradient-text-gold">$12 USD</span>
          </div>
          <p className="mt-3 text-text-muted text-sm">
            74% de descuento por tiempo limitado
          </p>
        </div>
      </div>
    </section>
  )
}

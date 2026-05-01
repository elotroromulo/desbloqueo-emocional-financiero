const steps = [
  {
    num: '1',
    title: 'Compra y accede',
    desc: 'Haz clic en el botón, completa el pago seguro en Hotmart y recibe acceso inmediato a la guía completa en tu correo.',
    detail: 'Tarda menos de 3 minutos',
  },
  {
    num: '2',
    title: 'Aplica los módulos',
    desc: 'Dedica 30 minutos al día durante 7 días. Cada módulo incluye lectura, ejercicios prácticos y una técnica de liberación emocional.',
    detail: '30 min/día por 7 días',
  },
  {
    num: '3',
    title: 'Observa la transformación',
    desc: 'Al terminar el día 7 tendrás claridad, herramientas activas y un plan de 30 días para consolidar tu nueva relación con el dinero.',
    detail: 'Resultados desde el día 1',
  },
]

export default function HowItWorks() {
  return (
    <section className="section-padding bg-dark-surface" id="como-funciona">
      <div className="container-max mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">
            Proceso
          </span>
          <h2 className="section-title mt-3 mb-4">
            Así de{' '}
            <span className="gradient-text">simple funciona</span>
          </h2>
          <p className="section-sub max-w-xl mx-auto">
            No necesitas experiencia previa en trabajo emocional. El proceso
            está diseñado para ser claro, directo y efectivo desde el primer día.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div
            className="hidden lg:block absolute top-10 left-1/6 right-1/6 h-px bg-gradient-to-r from-primary/20 via-gold/40 to-primary/20"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                {/* Step number */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-3xl font-serif font-black text-white mb-6 shadow-[0_0_32px_rgba(124,58,237,0.4)] group-hover:shadow-[0_0_48px_rgba(124,58,237,0.6)] transition-shadow duration-300">
                  {step.num}
                </div>

                {/* Content */}
                <h3 className="font-serif text-2xl font-bold text-text-primary mb-3">
                  {step.title}
                </h3>
                <p className="text-text-muted leading-relaxed mb-4">
                  {step.desc}
                </p>
                <span className="text-xs text-gold bg-gold/10 border border-gold/20 px-3 py-1 rounded-full font-medium">
                  {step.detail}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 card-glass px-6 py-4 border-primary/20">
            <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <p className="text-text-muted text-sm">
              Compatible con celular, tablet y computadora. Puedes avanzar a tu
              propio ritmo.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

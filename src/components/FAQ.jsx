import { useState } from 'react'

const faqs = [
  {
    q: '¿Para quién es esta guía?',
    a: 'Para cualquier persona que sienta que sus emociones interfieren con su relación con el dinero — ya sea que ganes mucho o poco, que seas empleado o emprendedor. Si alguna vez te has preguntado "¿por qué no puedo avanzar económicamente si me esfuerzo tanto?", esta guía es para ti.',
  },
  {
    q: '¿Necesito experiencia previa en trabajo emocional?',
    a: 'No. La guía está diseñada para comenzar desde cero. Cada módulo explica los conceptos de forma sencilla antes de guiarte por los ejercicios prácticos. No se requiere ningún conocimiento previo de psicología, EFT ni meditación.',
  },
  {
    q: '¿Qué formato tiene el producto?',
    a: 'Recibes acceso inmediato a: una guía en formato PDF (descargable, para leer desde cualquier dispositivo), una meditación guiada en formato MP3, y una plantilla de diario en PDF. Todo se entrega directamente a tu correo electrónico a través de Hotmart.',
  },
  {
    q: '¿Cuánto tiempo necesito dedicarle al día?',
    a: 'Con 30 minutos al día durante 7 días es suficiente para completar la guía y aplicar los ejercicios. Puedes avanzar a tu propio ritmo — el acceso es permanente y puedes volver a revisar el material cuando quieras.',
  },
  {
    q: '¿Cómo funciona la garantía de 7 días?',
    a: 'Después de tu compra, tienes 7 días para solicitar reembolso completo desde tu cuenta de Hotmart. El proceso es sencillo: entras a tu cuenta, buscas la compra y solicitas el reembolso. Hotmart lo procesa automáticamente sin necesidad de contactar a nadie. Tu dinero regresa en 1-5 días hábiles dependiendo de tu banco.',
  },
  {
    q: '¿Realmente funciona en $12?',
    a: 'El precio bajo es intencional — queremos eliminar cualquier barrera para que puedas acceder a esta transformación. El valor del contenido es mucho mayor, pero creemos que la información de alto impacto debe ser accesible. Miles de personas han obtenido resultados significativos con esta guía.',
  },
  {
    q: '¿Puedo comprar desde cualquier país de Latinoamérica?',
    a: 'Sí. Hotmart procesa pagos desde todos los países de Latinoamérica y acepta tarjetas de crédito y débito (Visa, Mastercard, Amex), PayPal, transferencia bancaria (según el país) y efectivo en puntos de pago (según disponibilidad). El producto se entrega en español.',
  },
]

function FaqItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border-b border-dark-border last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full text-left py-5 flex items-center justify-between gap-4 cursor-pointer group"
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-text-primary group-hover:text-primary-light transition-colors duration-200">
          {faq.q}
        </span>
        <span
          className={`flex-shrink-0 w-6 h-6 rounded-full border border-dark-border flex items-center justify-center transition-all duration-200 ${
            isOpen ? 'bg-primary border-primary rotate-45' : 'group-hover:border-primary/50'
          }`}
          aria-hidden="true"
        >
          <svg className="w-3 h-3 text-text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 pb-5' : 'max-h-0'
        }`}
      >
        <p className="text-text-muted leading-relaxed">{faq.a}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="section-padding bg-dark" id="faq">
      <div className="container-max mx-auto">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">
            Preguntas frecuentes
          </span>
          <h2 className="section-title mt-3 mb-4">
            Resolvemos tus{' '}
            <span className="gradient-text">dudas</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto card-dark p-6 md:p-8">
          {faqs.map((faq, i) => (
            <FaqItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

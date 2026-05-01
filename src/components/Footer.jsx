export default function Footer({ hotmartUrl }) {
  return (
    <footer className="bg-dark border-t border-dark-border py-12 px-4">
      <div className="container-max mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="font-serif font-black text-2xl gradient-text mb-1">DEF</div>
            <p className="text-text-faint text-xs">Desbloqueo Emocional Financiero</p>
          </div>

          {/* Links */}
          <nav aria-label="Pie de página">
            <ul className="flex flex-wrap items-center justify-center gap-6 text-xs text-text-faint">
              <li>
                <a href="#problema" className="hover:text-text-muted transition-colors duration-200 cursor-pointer">
                  El Problema
                </a>
              </li>
              <li>
                <a href="#contenido" className="hover:text-text-muted transition-colors duration-200 cursor-pointer">
                  Qué Incluye
                </a>
              </li>
              <li>
                <a href="#testimonios" className="hover:text-text-muted transition-colors duration-200 cursor-pointer">
                  Resultados
                </a>
              </li>
              <li>
                <a href="#precio" className="hover:text-text-muted transition-colors duration-200 cursor-pointer">
                  Precio
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-text-muted transition-colors duration-200 cursor-pointer">
                  FAQ
                </a>
              </li>
            </ul>
          </nav>

          {/* CTA mini */}
          <a
            href={hotmartUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold py-2.5 px-6 text-sm font-bold"
          >
            Comprar $12 USD
          </a>
        </div>

        <div className="divider-glow mt-8 mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-text-faint">
          <p>&copy; {new Date().getFullYear()} Desbloqueo Emocional Financiero. Todos los derechos reservados.</p>
          <p className="text-center">
            Este producto se vende a través de Hotmart. Hotmart es la intermediaria de venta, pero no patrocinadora ni responsable del contenido del producto.
          </p>
        </div>
      </div>
    </footer>
  )
}

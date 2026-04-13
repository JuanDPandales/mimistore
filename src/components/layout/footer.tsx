export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="container-app py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="font-serif text-lg font-bold text-var(--color-text-heading) mb-3">
              mimi store
            </p>
            <p className="text-sm text-var(--color-earth-medium) max-w-xs leading-relaxed">
              Una selección curada de productos para quienes valoran la calidad
              y el buen diseño. Desde tecnología hasta estilo de vida.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-medium tracking-widest uppercase text-var(--color-text-heading) mb-4">
              Tienda
            </h4>
            <ul className="space-y-2 text-sm text-var(--color-earth-medium)">
              <li>
                <a
                  href="#products"
                  className="hover:text-var(--color-earth-warm) transition-colors"
                >
                  Colección completa
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-var(--color-earth-warm) transition-colors"
                >
                  Novedades
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-var(--color-earth-warm) transition-colors"
                >
                  Tarjeta regalo
                </a>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-xs font-medium tracking-widest uppercase text-var(--color-text-heading) mb-4">
              Info
            </h4>
            <ul className="space-y-2 text-sm text-var(--color-earth-medium)">
              <li>
                <a
                  href="#"
                  className="hover:text-var(--color-earth-warm) transition-colors"
                >
                  Envíos y devoluciones
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-var(--color-earth-warm) transition-colors"
                >
                  Sobre nosotros
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-var(--color-earth-warm) transition-colors"
                >
                  Contacto
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider mb-6" />

        <p className="text-xs text-var(--color-earth-light)">
          © {new Date().getFullYear()} Mimi Store. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}

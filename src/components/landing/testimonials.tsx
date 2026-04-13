interface Testimonial {
  quote: string;
  name: string;
  location: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Compré unos auriculares y un organizador. Llegaron rápido y la presentación es de otra liga. Se nota el cuidado.",
    name: "Lucía R.",
    location: "Madrid",
  },
  {
    quote:
      "La variedad me sorprendió. Desde herramientas hasta libros, todo bien curado. Ya hice tres pedidos.",
    name: "Tomás M.",
    location: "Buenos Aires",
  },
  {
    quote:
      "Buscaba un regalo para mi hermana y encontré el perfecto. La descripción del producto era exacta. Confiable al 100%.",
    name: "Carolina P.",
    location: "Bogotá",
  },
];

export function Testimonials() {
  return (
    <section className="py-16 lg:py-24">
      <p className="text-xs font-medium tracking-[0.2em] uppercase text-var(--color-earth-warm) mb-4">
        Quienes nos eligen
      </p>
      <h2 className="text-3xl md:text-4xl mb-12 max-w-md text-var(--color-text-heading)">
        Palabras que nos
        <br />
        <span className="italic font-normal text-var(--color-earth-warm)">
          importan
        </span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {testimonials.map((t, i) => (
          <blockquote key={i} className="space-y-5">
            <p className="text-[15px] leading-relaxed text-var(--color-earth-dark) italic">
              &ldquo;{t.quote}&rdquo;
            </p>
            <footer className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-var(--color-earth-warm)/20 flex items-center justify-center">
                <span className="text-xs font-serif font-bold text-var(--color-earth-warm)">
                  {t.name.charAt(0)}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-var(--color-text-heading)">
                  {t.name}
                </p>
                <p className="text-xs text-var(--color-earth-light)">
                  {t.location}
                </p>
              </div>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

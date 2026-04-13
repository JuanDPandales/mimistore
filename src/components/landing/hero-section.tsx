import { ArrowDown } from "lucide-react";

interface HeroSectionProps {
  onExplore: () => void;
}

export function HeroSection({ onExplore }: HeroSectionProps) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center py-12 lg:py-20">
      {/* Text */}
      <div className="order-2 lg:order-1 max-w-lg">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-var(--color-earth-warm) mb-6">
          Colección curada · 150+ productos
        </p>

        <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.15] mb-6 text-var(--color-text-heading)">
          Lo mejor,
          <br />
          <span className="italic font-normal text-var(--color-earth-warm)">
            bien elegido
          </span>
        </h1>

        <p className="text-[15px] text-var(--color-earth-medium) leading-relaxed mb-10 max-w-md">
          Desde tecnología hasta cuidado personal, pasando por libros e
          instrumentos musicales. Una selección pensada para quienes buscan
          calidad y buen diseño.
        </p>

        <button
          onClick={onExplore}
          className="inline-flex items-center gap-3 text-sm font-medium tracking-wide uppercase text-var(--color-text-heading) border-b-2 border-(--color-earth-warm) pb-1.5 hover:text-var(--color-earth-warm) transition-colors duration-300"
        >
          Explorar todo
          <ArrowDown className="w-4 h-4" />
        </button>
      </div>

      {/* Image */}
      <div className="order-1 lg:order-2">
        <div className="relative aspect-4/5 lg:aspect-3/4 overflow-hidden rounded-sm">
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=1000&fit=crop&q=80"
            alt="Selección curada de productos"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-linear-to-t from-var(--color-text-heading)/15 to-transparent" />
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';
import { ArrowRight, Building2 } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative h-[600px] lg:h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-secondary/80 to-neutral-900/90" />

      {/* Decorative Elements */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE4YzAtMS4xMDUuODk1LTIgMi0yczIgLjg5NSAyIDJjMS4xMDUgMiAyIDIgMi0uODk1IDItMnMtMi0uODk1LTItMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />

      {/* Content */}
      <div className="relative z-10 container-custom">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
            <Building2 className="h-4 w-4 text-white/80" />
            <span className="text-white/90 text-sm font-medium">
              Más de 15 años de experiencia
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Encuentra tu propiedad
            <span className="block text-white/90 mt-2">ideal con nosotros</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            Te ayudamos a comprar, vender o arrendar propiedades en las mejores
            zonas de Santiago con confianza y seguridad.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/propiedades?operation=venta"
              className="group inline-flex items-center px-8 py-4 rounded-xl bg-white text-primary font-semibold hover:bg-white/90 transition-all hover:shadow-xl"
            >
              Comprar Propiedad
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/propiedades?operation=arriendo"
              className="inline-flex items-center px-8 py-4 rounded-xl border-2 border-white text-white font-semibold hover:bg-white hover:text-primary transition-all"
            >
              Arrendar Propiedad
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-white/20">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                500+
              </div>
              <div className="text-white/70 text-sm">Propiedades vendidas</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                15+
              </div>
              <div className="text-white/70 text-sm">Años de experiencia</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                98%
              </div>
              <div className="text-white/70 text-sm">Clientes satisfechos</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 rounded-full bg-white/50 animate-pulse" />
        </div>
      </div>
    </section>
  );
}

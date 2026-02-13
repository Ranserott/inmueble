import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function AboutSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary text-sm font-medium mb-4">
              Quiénes Somos
            </span>
            <h2 className="heading-secondary mb-6">
              Tu aliado confiable en el mercado inmobiliario
            </h2>
            <p className="text-neutral-600 text-lg leading-relaxed mb-6">
              Somos una corredora de propiedades con más de 15 años de experiencia
              en el mercado chileno. Nos especializamos en la compra, venta y
              arriendo de propiedades residenciales y comerciales en Santiago.
            </p>
            <p className="text-neutral-600 leading-relaxed mb-8">
              Nuestro compromiso es brindarte un servicio personalizado, con
              transparencia y profesionalismo en cada transacción. Trabajamos
              contigo para encontrar la propiedad perfecta que se ajuste a tus
              necesidades y presupuesto.
            </p>
            <Link
              href="/nosotros"
              className="inline-flex items-center text-primary font-semibold hover:text-primary-600 transition-colors group"
            >
              Conócenos mejor
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary to-secondary overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-white/10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <div className="text-6xl font-bold mb-2">15+</div>
                  <div className="text-xl">Años de Experiencia</div>
                </div>
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-6 max-w-xs">
              <div className="flex items-center space-x-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                  <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-neutral-900">Confianza</div>
                  <div className="text-sm text-neutral-600">100% verificada</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

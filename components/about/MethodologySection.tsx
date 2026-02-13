import { Search, FileCheck, Handshake, KeyRound } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: '1. Exploración',
    description: 'Conocemos tus necesidades y buscamos las propiedades que mejor se ajusten a tus requerimientos.',
    color: 'blue',
  },
  {
    icon: FileCheck,
    title: '2. Evaluación',
    description: 'Te presentamos las opciones más relevantes y te ayudamos a evaluar cada propiedad en detalle.',
    color: 'green',
  },
  {
    icon: Handshake,
    title: '3. Negociación',
    description: 'Te asesoramos en el proceso de negociación para obtener las mejores condiciones.',
    color: 'purple',
  },
  {
    icon: KeyRound,
    title: '4. Cierre',
    description: 'Te acompañamos durante todo el proceso hasta la firma de escritura y entrega de llaves.',
    color: 'amber',
  },
];

const colorStyles = {
  blue: {
    bg: 'bg-blue-100',
    text: 'text-blue-600',
    border: 'border-blue-200',
  },
  green: {
    bg: 'bg-green-100',
    text: 'text-green-600',
    border: 'border-green-200',
  },
  purple: {
    bg: 'bg-purple-100',
    text: 'text-purple-600',
    border: 'border-purple-200',
  },
  amber: {
    bg: 'bg-amber-100',
    text: 'text-amber-600',
    border: 'border-amber-200',
  },
};

export function MethodologySection() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary text-sm font-medium mb-4">
            Nuestra Metodología
          </span>
          <h2 className="heading-secondary mb-4">
            Así trabajamos contigo
          </h2>
          <p className="text-neutral-600 text-lg">
            Un proceso probado que garantiza resultados exitosos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const styles = colorStyles[step.color as keyof typeof colorStyles];

            return (
              <div
                key={step.title}
                className={`
                  relative bg-white rounded-2xl p-8 shadow-lg
                  border-2 ${styles.border}
                  hover:shadow-xl transition-shadow
                `}
              >
                {/* Number */}
                <div className={`absolute -top-4 left-8 h-8 w-8 rounded-full ${styles.bg} ${styles.text} flex items-center justify-center font-bold text-sm`}>
                  {index + 1}
                </div>

                {/* Icon */}
                <div className={`flex h-16 w-16 items-center justify-center rounded-xl ${styles.bg} ${styles.text} mb-6 mt-2`}>
                  <Icon className="h-8 w-8" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-neutral-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {step.description}
                </p>

                {/* Arrow */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 text-neutral-300">
                    <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

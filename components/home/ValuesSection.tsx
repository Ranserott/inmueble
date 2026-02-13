import { Shield, TrendingUp, Users } from 'lucide-react';

const values = [
  {
    icon: Shield,
    title: 'Transparencia',
    description: 'Operamos con total honestidad y claridad en cada transacción.',
    color: 'blue',
  },
  {
    icon: TrendingUp,
    title: 'Experiencia',
    description: 'Más de 15 años en el mercado nos respaldan.',
    color: 'green',
  },
  {
    icon: Users,
    title: 'Compromiso',
    description: 'Tu satisfacción es nuestra prioridad absoluta.',
    color: 'purple',
  },
];

const colorStyles = {
  blue: {
    bg: 'bg-blue-100',
    text: 'text-blue-600',
  },
  green: {
    bg: 'bg-green-100',
    text: 'text-green-600',
  },
  purple: {
    bg: 'bg-purple-100',
    text: 'text-purple-600',
  },
};

export function ValuesSection() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary text-sm font-medium mb-4">
            Nuestros Valores
          </span>
          <h2 className="heading-secondary mb-4">
            Por qué elegirnos
          </h2>
          <p className="text-neutral-600 text-lg">
            Nos diferenciamos por nuestro compromiso con la excelencia y la satisfacción del cliente.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value) => {
            const Icon = value.icon;
            const styles = colorStyles[value.color as keyof typeof colorStyles];

            return (
              <div
                key={value.title}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${styles.bg} ${styles.text} mb-6`}>
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

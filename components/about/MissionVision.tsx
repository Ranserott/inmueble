import { Target, Eye, Heart } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Misión',
    description: 'Brindar un servicio inmobiliario de excelencia, ayudando a nuestros clientes a encontrar su propiedad ideal con transparencia y compromiso.',
    color: 'blue',
  },
  {
    icon: Eye,
    title: 'Visión',
    description: 'Ser la corredora de propiedades líder en Chile, reconocida por nuestra profesionalismo, confianza y resultados.',
    color: 'green',
  },
  {
    icon: Heart,
    title: 'Valores',
    description: 'Transparencia, compromiso, excelencia e integridad son los pilares que guían todas nuestras acciones.',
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

export function MissionVision() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary text-sm font-medium mb-4">
            Misión y Visión
          </span>
          <h2 className="heading-secondary mb-4">
            Lo que nos define
          </h2>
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
                <div className={`flex h-16 w-16 items-center justify-center rounded-xl ${styles.bg} ${styles.text} mb-6`}>
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-4">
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

import { Calendar, Trophy, Users, Award } from 'lucide-react';

const milestones = [
  {
    year: '2008',
    title: 'Fundación',
    description: 'Comenzamos con un equipo de 3 profesionales.',
    icon: Calendar,
  },
  {
    year: '2013',
    title: 'Primera Oficina',
    description: 'Abrimos nuestra primera oficina en Las Condes.',
    icon: Award,
  },
  {
    year: '2018',
    title: '500 Propiedades',
    description: 'Alcanzamos las 500 propiedades vendidas.',
    icon: Trophy,
  },
  {
    year: '2024',
    title: 'Expansión',
    description: 'Más de 15 años de experiencia y un equipo consolidado.',
    icon: Users,
  },
];

export function HistorySection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary text-sm font-medium mb-4">
            Nuestra Historia
          </span>
          <h2 className="heading-secondary mb-4">
            Más de 15 años de experiencia
          </h2>
          <p className="text-neutral-600 text-lg">
            Desde nuestra fundación en 2008, hemos crecido para convertirnos en una de las corredoras más confiables de Santiago.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {milestones.map((milestone, index) => {
            const Icon = milestone.icon;
            return (
              <div
                key={milestone.year}
                className="relative text-center"
              >
                {/* Timeline Line */}
                {index < milestones.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] border-t-2 border-dashed border-neutral-200" />
                )}

                {/* Content */}
                <div className="relative">
                  <div className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-primary-10 text-primary mb-6">
                    <Icon className="h-10 w-10" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">
                    {milestone.year}
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-neutral-600 text-sm">
                    {milestone.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

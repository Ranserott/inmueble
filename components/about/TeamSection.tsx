import { Mail, Phone, Linkedin } from 'lucide-react';

const team = [
  {
    id: '1',
    name: 'Carlos González',
    role: 'Fundador & Director Ejecutivo',
    bio: 'Más de 20 años de experiencia en el mercado inmobiliario. Abogado especializado en derecho inmobiliario.',
    image: '/images/team-carlos.jpg',
    email: 'carlos@inmobiliaria-premium.cl',
    phone: '+56 9 1234 5678',
    linkedin: 'https://linkedin.com',
  },
  {
    id: '2',
    name: 'María Fernández',
    role: 'Directora Comercial',
    bio: 'Especialista en propiedades de lujo y gestión de carteras. Más de 12 años en la industria.',
    image: '/images/team-maria.jpg',
    email: 'maria@inmobiliaria-premium.cl',
    phone: '+56 9 2345 6789',
    linkedin: 'https://linkedin.com',
  },
  {
    id: '3',
    name: 'Roberto Muñoz',
    role: 'Corredor Senior',
    bio: 'Experto en el mercado de Las Condes y Vitacura. Más de 8 años de experiencia.',
    image: '/images/team-roberto.jpg',
    email: 'roberto@inmobiliaria-premium.cl',
    phone: '+56 9 3456 7890',
    linkedin: 'https://linkedin.com',
  },
  {
    id: '4',
    name: 'Ana María López',
    role: 'Corredora Senior',
    bio: 'Especialista en propiedades para familias y asesoría integral. Más de 6 años en el rubro.',
    image: '/images/team-ana.jpg',
    email: 'ana@inmobiliaria-premium.cl',
    phone: '+56 9 4567 8901',
    linkedin: 'https://linkedin.com',
  },
];

export function TeamSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary text-sm font-medium mb-4">
            Nuestro Equipo
          </span>
          <h2 className="heading-secondary mb-4">
            Profesionales a tu servicio
          </h2>
          <p className="text-neutral-600 text-lg">
            Contamos con un equipo de corredores altamente capacitados y comprometidos con tu satisfacción.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden group"
            >
              {/* Image */}
              <div className="aspect-[4/5] bg-gradient-to-br from-primary/20 to-secondary/20 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-white/80 flex items-center justify-center text-primary text-3xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-neutral-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-primary text-sm font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-neutral-600 text-sm leading-relaxed mb-4">
                  {member.bio}
                </p>

                {/* Contact */}
                <div className="pt-4 border-t border-neutral-200 space-y-2">
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center text-sm text-neutral-600 hover:text-primary transition-colors"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    {member.email}
                  </a>
                  <a
                    href={`tel:${member.phone}`}
                    className="flex items-center text-sm text-neutral-600 hover:text-primary transition-colors"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    {member.phone}
                  </a>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-sm text-neutral-600 hover:text-primary transition-colors"
                  >
                    <Linkedin className="h-4 w-4 mr-2" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

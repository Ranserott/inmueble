import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const contactInfo = {
  address: 'Av. Las Condes 12345, Oficina 501, Las Condes, Santiago',
  phone: '+56 2 2345 6789',
  email: 'contacto@inmobiliaria.cl',
  whatsapp: '+56 9 1234 5678',
  workingHours: {
    weekdays: 'Lunes a Viernes: 9:00 - 18:00',
    saturday: 'Sábados: 10:00 - 14:00',
  },
};

export function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-neutral-900 mb-6">Información de Contacto</h3>
        <p className="text-neutral-600">
          Estamos disponibles para atender tus consultas y ayudarte a encontrar la propiedad ideal.
        </p>
      </div>

      <div className="space-y-6">
        <div className="flex items-start space-x-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-10 text-primary flex-shrink-0">
            <MapPin className="h-6 w-6" />
          </div>
          <div>
            <h4 className="font-semibold text-neutral-900 mb-1">Dirección</h4>
            <p className="text-neutral-600">{contactInfo.address}</p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-10 text-primary flex-shrink-0">
            <Phone className="h-6 w-6" />
          </div>
          <div>
            <h4 className="font-semibold text-neutral-900 mb-1">Teléfono</h4>
            <p className="text-neutral-600">{contactInfo.phone}</p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-10 text-primary flex-shrink-0">
            <Mail className="h-6 w-6" />
          </div>
          <div>
            <h4 className="font-semibold text-neutral-900 mb-1">Correo electrónico</h4>
            <a href={`mailto:${contactInfo.email}`} className="text-neutral-600 hover:text-primary transition-colors">
              {contactInfo.email}
            </a>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-10 text-primary flex-shrink-0">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <h4 className="font-semibold text-neutral-900 mb-1">Horario de atención</h4>
            <p className="text-neutral-600">{contactInfo.workingHours.weekdays}</p>
            <p className="text-neutral-600">{contactInfo.workingHours.saturday}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

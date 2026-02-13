import { ContactForm } from './ContactForm';
import { ContactInfo } from './ContactInfo';
import { ContactMap } from './ContactMap';
import { SocialLinks } from './SocialLinks';

export function ContactSection() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary text-sm font-medium mb-4">
            Contacto
          </span>
          <h2 className="heading-secondary mb-4">
            ¿Tienes alguna consulta?
          </h2>
          <p className="text-neutral-600 text-lg">
            Estamos aquí para ayudarte. Contáctanos y te responderemos a la brevedad.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <ContactForm />
          </div>

          <div className="space-y-8">
            <ContactInfo />
            <SocialLinks />
            <ContactMap />
          </div>
        </div>
      </div>
    </section>
  );
}

import { ContactForm } from '@/components/contact/ContactForm';
import { ContactInfo } from '@/components/contact/ContactInfo';
import { ContactMap } from '@/components/contact/ContactMap';
import { SocialLinks } from '@/components/contact/SocialLinks';

export const metadata = {
  title: 'Contacto',
  description: 'Contáctanos para comprar, vender o arrendar propiedades en Santiago. Estamos aquí para ayudarte.',
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-20">
        <div className="container-custom">
          <h1 className="heading-primary text-white mb-4">Contacto</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Estamos aquí para ayudarte a encontrar tu propiedad ideal o asesorarte en tu transacción inmobiliaria.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="mb-8">
                <h2 className="heading-tertiary mb-4">Envíanos un mensaje</h2>
                <p className="text-neutral-600">
                  Completa el formulario y te responderemos a la brevedad.
                </p>
              </div>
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
    </>
  );
}

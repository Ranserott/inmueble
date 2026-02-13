import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PropertyGallery } from '@/components/properties/PropertyGallery';
import { PropertyDetails } from '@/components/properties/PropertyDetails';
import { PropertyMap } from '@/components/properties/PropertyMap';
import { ContactForm } from '@/components/contact/ContactForm';

// Mock property data - in production this would come from an API
const mockProperty = {
  id: '1',
  title: 'Departamento Moderno en Las Condes',
  description: `Hermoso departamento con vista panorámica hacia la cordillera, ubicado en una de las mejores zonas de Las Condes.

La propiedad cuenta con 3 amplios dormitorios, 2 baños, un espacioso living comedor con salida a balcón, y cocina completamente equipada.

El edificio ofrece excelentes amenities incluyendo gimnasio, piscina, quincho y áreas verdes. Cuenta con 2 estacionamientos y bodega.

Ubicación privilegiada cerca de metros, colegios, bancos, restaurantes y servicios. Ideal para familias que buscan calidad de vida y excelente ubicación.`,
  type: 'departamento' as const,
  operation: 'venta' as const,
  status: 'disponible' as const,
  price: 185000000,
  currency: 'CLP' as const,
  address: {
    street: 'Av. Las Condes',
    number: '12345',
    commune: 'las-condes',
    city: 'Santiago',
    region: 'Metropolitana',
  },
  location: { lat: -33.38, lng: -70.57 },
  features: {
    bedrooms: 3,
    bathrooms: 2,
    builtArea: 95,
    totalArea: 105,
    parkingSpaces: 2,
    floor: 8,
    furnished: true,
    yearBuilt: 2018,
  },
  images: [
    '/images/property-1.jpg',
    '/images/property-1-2.jpg',
    '/images/property-1-3.jpg',
    '/images/property-1-4.jpg',
    '/images/property-1-5.jpg',
    '/images/property-1-6.jpg',
  ],
  featuredImage: '/images/property-1.jpg',
  amenities: ['gimnasio', 'piscina', 'quincho', 'areas-verdes', 'seguridad-24h'],
  tags: ['destacado', 'vista-panoramica'],
  publishedAt: '2024-01-15',
  updatedAt: '2024-01-15',
  code: 'LC001',
};

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return {
    title: `${mockProperty.title} | Inmobiliaria`,
    description: mockProperty.description.slice(0, 160) + '...',
  };
}

export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // In production, fetch property from API using params.id
  const property = mockProperty;

  if (!property) {
    notFound();
  }

  return (
    <>
      {/* Breadcrumb */}
      <nav className="bg-neutral-50 border-b border-neutral-200">
        <div className="container-custom py-4">
          <ol className="flex items-center space-x-2 text-sm">
            <li>
              <Link href="/" className="text-neutral-600 hover:text-primary transition-colors">
                Inicio
              </Link>
            </li>
            <li className="text-neutral-400">/</li>
            <li>
              <Link href="/propiedades" className="text-neutral-600 hover:text-primary transition-colors">
                Propiedades
              </Link>
            </li>
            <li className="text-neutral-400">/</li>
            <li className="text-neutral-900 font-medium">{property.code}</li>
          </ol>
        </div>
      </nav>

      {/* Main Content */}
      <div className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Property Info */}
            <div className="lg:col-span-2 space-y-8">
              <PropertyGallery images={property.images} title={property.title} />
              <PropertyDetails property={property} />

              {/* Map Section */}
              <div>
                <h2 className="heading-tertiary mb-6">Ubicación</h2>
                <PropertyMap
                  lat={property.location.lat}
                  lng={property.location.lng}
                  address={`${property.address.street} ${property.address.number}, ${property.address.commune}`}
                />
              </div>
            </div>

            {/* Contact Form Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    ¿Te interesa esta propiedad?
                  </h3>
                  <p className="text-neutral-600 text-sm mb-6">
                    Déjanos tus datos y te contactaremos a la brevedad.
                  </p>
                  <ContactForm />
                </div>

                {/* Agent Card */}
                <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-6 text-white">
                  <h4 className="font-semibold mb-4">Contactar Corredor</h4>
                  <div className="space-y-3 text-sm">
                    <a href="tel:+56912345678" className="flex items-center space-x-2 hover:underline">
                      <span>+56 9 1234 5678</span>
                    </a>
                    <a href="mailto:contacto@inmobiliaria-premium.cl" className="flex items-center space-x-2 hover:underline">
                      <span>contacto@inmobiliaria-premium.cl</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

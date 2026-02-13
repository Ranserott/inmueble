'use client';

import Link from 'next/link';
import { ArrowRight, MapPin, Bed, Bath, Maximize } from 'lucide-react';
import { formatPrice, formatArea } from '@/lib/utils/format';
import { Property } from '@/types';

// Mock data - will be replaced with actual data
const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Departamento Moderno en Las Condes',
    description: 'Hermoso departamento con vista panorámica, 3 dormitorios, 2 baños, living comedor y cocina amoblada.',
    type: 'departamento',
    operation: 'venta',
    status: 'disponible',
    price: 185000000,
    currency: 'CLP',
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
    },
    images: ['https://images.unsplash.com/photo-1502672260266-7b9c7103a0?w=800&auto=format&fit=crop&q=80'],
    featuredImage: 'https://images.unsplash.com/photo-1502672260266-7b9c7103a0?w=800&auto=format&fit=crop&q=80',
    amenities: ['gimnasio', 'piscina', 'estacionamiento'],
    tags: ['destacado', 'vista-panoramica'],
    publishedAt: '2024-01-15',
    updatedAt: '2024-01-15',
    code: 'LC001',
  },
  {
    id: '2',
    title: 'Casa Familiar en Vitacura',
    description: 'Espaciosa casa con jardín, 4 dormitorios, 3 baños, quincho y estacionamientos.',
    type: 'casa',
    operation: 'venta',
    status: 'disponible',
    price: 450000000,
    currency: 'CLP',
    address: {
      street: 'Calle Vitacura',
      number: '2345',
      commune: 'vitacura',
      city: 'Santiago',
      region: 'Metropolitana',
    },
    location: { lat: -33.38, lng: -70.57 },
    features: {
      bedrooms: 4,
      bathrooms: 3,
      builtArea: 220,
      totalArea: 380,
      parkingSpaces: 3,
      hasGarden: true,
      hasTerrace: true,
    },
    images: ['https://images.unsplash.com/photo-156860511492188-37b8746828?w=800&auto=format&fit=crop&q=80'],
    featuredImage: 'https://images.unsplash.com/photo-156860511492188-37b8746828?w=800&auto=format&fit=crop&q=80',
    amenities: ['jardin', 'quincho', 'estacionamiento'],
    tags: ['destacado', 'jardin'],
    publishedAt: '2024-01-10',
    updatedAt: '2024-01-10',
    code: 'VIT002',
  },
  {
    id: '3',
    title: 'Oficina en Providencia',
    description: 'Moderna oficina equipada, 80m2 útiles, ideal para startups y profesionales.',
    type: 'oficina',
    operation: 'arriendo',
    status: 'disponible',
    price: 450000,
    currency: 'CLP',
    address: {
      street: 'Av. Providencia',
      number: '1234',
      commune: 'providencia',
      city: 'Santiago',
      region: 'Metropolitana',
    },
    location: { lat: -33.43, lng: -70.65 },
    features: {
      builtArea: 80,
      parkingSpaces: 2,
      furnished: true,
    },
    images: ['https://images.unsplash.com/photo-1497366745476-16ac564579bc?w=800&auto=format&fit=crop&q=80'],
    featuredImage: 'https://images.unsplash.com/photo-1497366745476-16ac564579bc?w=800&auto=format&fit=crop&q=80',
    amenities: ['estacionamiento', 'aire-acondicionado'],
    tags: ['destacado', 'amoblada'],
    publishedAt: '2024-01-05',
    updatedAt: '2024-01-05',
    code: 'PROV003',
  },
];

export function FeaturedProperties() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary text-sm font-medium mb-4">
              Propiedades Destacadas
            </span>
            <h2 className="heading-secondary">
              Oportunidades únicas
            </h2>
          </div>
          <Link
            href="/propiedades"
            className="inline-flex items-center text-primary font-semibold hover:text-primary-600 transition-colors group"
          >
            Ver todas las propiedades
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockProperties.map((property) => (
            <Link
              key={property.id}
              href={`/propiedades/${property.id}`}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                {/* Image */}
                <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-secondary/20 relative overflow-hidden">
                  {/* Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                      property.operation === 'venta'
                        ? 'bg-green-500 text-white'
                        : 'bg-blue-500 text-white'
                    }`}>
                      {property.operation === 'venta' ? 'Venta' : 'Arriendo'}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                      <div className="text-2xl font-bold text-primary">
                        {formatPrice(property.price, property.currency)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Title */}
                  <h3 className="text-lg font-bold text-neutral-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {property.title}
                  </h3>

                  {/* Address */}
                  <div className="flex items-center text-neutral-600 mb-4">
                    <MapPin className="h-4 w-4 mr-1.5 flex-shrink-0" />
                    <span className="text-sm truncate">
                      {property.address.commune.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}, {property.address.city}
                    </span>
                  </div>

                  {/* Features */}
                  <div className="flex items-center gap-4 text-sm text-neutral-600">
                    {property.features.bedrooms && (
                      <div className="flex items-center">
                        <Bed className="h-4 w-4 mr-1" />
                        <span>{property.features.bedrooms}</span>
                      </div>
                    )}
                    {property.features.bathrooms && (
                      <div className="flex items-center">
                        <Bath className="h-4 w-4 mr-1" />
                        <span>{property.features.bathrooms}</span>
                      </div>
                    )}
                    {property.features.builtArea && (
                      <div className="flex items-center">
                        <Maximize className="h-4 w-4 mr-1" />
                        <span>{formatArea(property.features.builtArea)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

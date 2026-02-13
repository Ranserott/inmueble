'use client';

import React, { Suspense } from 'react';
import { PropertyGrid } from '@/components/properties/PropertyGrid';
import { PropertyFilters } from '@/components/properties/PropertyFilters';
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
    images: ['/images/property-1.jpg'],
    featuredImage: '/images/property-1.jpg',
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
    images: ['/images/property-2.jpg'],
    featuredImage: '/images/property-2.jpg',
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
    images: ['/images/property-3.jpg'],
    featuredImage: '/images/property-3.jpg',
    amenities: ['estacionamiento', 'aire-acondicionado'],
    tags: ['destacado', 'amoblada'],
    publishedAt: '2024-01-05',
    updatedAt: '2024-01-05',
    code: 'PROV003',
  },
  {
    id: '4',
    title: 'Departamento en Ñuñoa',
    description: 'Acogedor departamento cerca del metro, 2 dormitorios, 1 baño, 60m2.',
    type: 'departamento',
    operation: 'arriendo',
    status: 'disponible',
    price: 350000,
    currency: 'CLP',
    address: {
      street: 'Calle Ñuñoa',
      number: '456',
      commune: 'nunoa',
      city: 'Santiago',
      region: 'Metropolitana',
    },
    location: { lat: -33.45, lng: -70.6 },
    features: {
      bedrooms: 2,
      bathrooms: 1,
      builtArea: 60,
      parkingSpaces: 1,
    },
    images: ['/images/property-4.jpg'],
    featuredImage: '/images/property-4.jpg',
    amenities: ['estacionamiento'],
    tags: [],
    publishedAt: '2024-01-01',
    updatedAt: '2024-01-01',
    code: 'N004',
  },
  {
    id: '5',
    title: 'Casa en Lo Barnechea',
    description: 'Lujosa casa con piscina, 5 dormitorios, 4 baños, gran jardín y vista panorámica.',
    type: 'casa',
    operation: 'venta',
    status: 'disponible',
    price: 850000000,
    currency: 'CLP',
    address: {
      street: 'Calle Lo Barnechea',
      number: '789',
      commune: 'lo-barnechea',
      city: 'Santiago',
      region: 'Metropolitana',
    },
    location: { lat: -33.35, lng: -70.52 },
    features: {
      bedrooms: 5,
      bathrooms: 4,
      builtArea: 350,
      totalArea: 800,
      parkingSpaces: 4,
      hasGarden: true,
      hasPool: true,
      hasTerrace: true,
    },
    images: ['/images/property-5.jpg'],
    featuredImage: '/images/property-5.jpg',
    amenities: ['piscina', 'jardin', 'quincho', 'estacionamiento'],
    tags: ['destacado', 'lujo'],
    publishedAt: '2024-01-12',
    updatedAt: '2024-01-12',
    code: 'LB005',
  },
  {
    id: '6',
    title: 'Terreno en Santiago Centro',
    description: 'Terreno comercial en zona alta, 500m2, ideal para edificar.',
    type: 'terreno',
    operation: 'venta',
    status: 'disponible',
    price: 280000000,
    currency: 'CLP',
    address: {
      street: 'Calle Centro',
      number: '321',
      commune: 'santiago',
      city: 'Santiago',
      region: 'Metropolitana',
    },
    location: { lat: -33.45, lng: -70.67 },
    features: {
      totalArea: 500,
    },
    images: ['/images/property-6.jpg'],
    featuredImage: '/images/property-6.jpg',
    amenities: [],
    tags: [],
    publishedAt: '2024-01-08',
    updatedAt: '2024-01-08',
    code: 'SC006',
  },
];

export default function PropertiesPage() {
  const [filteredProperties, setFilteredProperties] = React.useState(mockProperties);
  const [activeFilterCount, setActiveFilterCount] = React.useState(0);

  const handleFiltersChange = (filters: any) => {
    let filtered = [...mockProperties];

    if (filters.operation) {
      filtered = filtered.filter(p => p.operation === filters.operation);
    }
    if (filters.type) {
      filtered = filtered.filter(p => p.type === filters.type);
    }
    if (filters.commune && filters.commune.length > 0) {
      filtered = filtered.filter(p => filters.commune.includes(p.address.commune));
    }
    if (filters.bedrooms) {
      filtered = filtered.filter(p => (p.features.bedrooms || 0) >= filters.bedrooms);
    }
    if (filters.bathrooms) {
      filtered = filtered.filter(p => (p.features.bathrooms || 0) >= filters.bathrooms);
    }
    if (filters.priceMin) {
      filtered = filtered.filter(p => p.price >= filters.priceMin);
    }
    if (filters.priceMax) {
      filtered = filtered.filter(p => p.price <= filters.priceMax);
    }

    setFilteredProperties(filtered);
    setActiveFilterCount(Object.keys(filters).filter(k => filters[k]).length);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-16">
        <div className="container-custom">
          <h1 className="heading-primary text-white mb-4">Propiedades</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Explora nuestra selección exclusiva de propiedades en venta y arriendo en las mejores zonas de Santiago.
          </p>
        </div>
      </section>

      {/* Properties */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex gap-8">
            {/* Sidebar Filters */}
            <PropertyFilters
              onFiltersChange={handleFiltersChange}
              activeFilterCount={activeFilterCount}
            />

            {/* Property Grid */}
            <div className="flex-1">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-neutral-600">
                  Se encontraron <span className="font-semibold text-neutral-900">{filteredProperties.length}</span> propiedades
                </p>
              </div>

              <Suspense fallback={<div>Cargando...</div>}>
                <PropertyGrid properties={filteredProperties} />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

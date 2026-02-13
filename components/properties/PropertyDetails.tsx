'use client';

import { MapPin, Bed, Bath, Maximize, Calendar, Hash, Ruler } from 'lucide-react';
import { formatPrice, formatArea } from '@/lib/utils/format';
import { Property } from '@/types';

interface PropertyDetailsProps {
  property: Property;
}

export function PropertyDetails({ property }: PropertyDetailsProps) {
  const features = [
    ...(property.features.bedrooms ? [{
      icon: Bed,
      label: 'Dormitorios',
      value: property.features.bedrooms.toString(),
    }] : []),
    ...(property.features.bathrooms ? [{
      icon: Bath,
      label: 'Baños',
      value: property.features.bathrooms.toString(),
    }] : []),
    ...(property.features.builtArea ? [{
      icon: Ruler,
      label: 'Superficie útil',
      value: formatArea(property.features.builtArea),
    }] : []),
    ...(property.features.totalArea ? [{
      icon: Maximize,
      label: 'Superficie total',
      value: formatArea(property.features.totalArea),
    }] : []),
    ...(property.features.parkingSpaces ? [{
      icon: Hash,
      label: 'Estacionamientos',
      value: property.features.parkingSpaces.toString(),
    }] : []),
  ];

  return (
    <div className="space-y-8">
      {/* Price & Operation */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold ${
              property.operation === 'venta' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
            }`}>
              {property.operation === 'venta' ? 'Venta' : 'Arriendo'}
            </span>
            {property.status !== 'disponible' && (
              <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold bg-neutral-100 text-neutral-700">
                {property.status === 'vendido' ? 'Vendido' : property.status === 'arrendado' ? 'Arrendado' : 'Reservado'}
              </span>
            )}
          </div>
          <div className="text-4xl font-bold text-primary">
            {formatPrice(property.price, property.currency)}
          </div>
        </div>
        <div className="text-sm text-neutral-500">
          Código: <span className="font-mono font-semibold">{property.code}</span>
        </div>
      </div>

      {/* Address */}
      <div className="flex items-start space-x-3 p-4 rounded-xl bg-neutral-50">
        <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-neutral-900 mb-1">Ubicación</h3>
          <p className="text-neutral-600">
            {property.address.street} {property.address.number}, {property.address.commune.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}, {property.address.city}
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <div>
        <h3 className="font-semibold text-neutral-900 mb-4">Características</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.label} className="flex items-center space-x-3 p-4 rounded-xl bg-neutral-50">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm text-neutral-600">{feature.label}</div>
                  <div className="font-semibold text-neutral-900">{feature.value}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Additional Features */}
      {(property.features.furnished || property.features.hasPool || property.features.hasGarden || property.features.hasTerrace || property.features.yearBuilt) && (
        <div>
          <h3 className="font-semibold text-neutral-900 mb-4">Características adicionales</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {property.features.furnished && (
              <div className="flex items-center space-x-2 p-3 rounded-lg bg-neutral-50">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-neutral-700">Amoblado</span>
              </div>
            )}
            {property.features.hasPool && (
              <div className="flex items-center space-x-2 p-3 rounded-lg bg-neutral-50">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-neutral-700">Piscina</span>
              </div>
            )}
            {property.features.hasGarden && (
              <div className="flex items-center space-x-2 p-3 rounded-lg bg-neutral-50">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-neutral-700">Jardín</span>
              </div>
            )}
            {property.features.hasTerrace && (
              <div className="flex items-center space-x-2 p-3 rounded-lg bg-neutral-50">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-neutral-700">Terraza</span>
              </div>
            )}
            {property.features.floor && (
              <div className="flex items-center space-x-2 p-3 rounded-lg bg-neutral-50">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-neutral-700">Piso {property.features.floor}</span>
              </div>
            )}
            {property.features.yearBuilt && (
              <div className="flex items-center space-x-2 p-3 rounded-lg bg-neutral-50">
                <Calendar className="h-4 w-4 text-neutral-600" />
                <span className="text-neutral-700">Año {property.features.yearBuilt}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Description */}
      <div>
        <h3 className="font-semibold text-neutral-900 mb-4">Descripción</h3>
        <p className="text-neutral-600 leading-relaxed whitespace-pre-line">
          {property.description}
        </p>
      </div>

      {/* Amenities */}
      {property.amenities.length > 0 && (
        <div>
          <h3 className="font-semibold text-neutral-900 mb-4">Servicios y amenities</h3>
          <div className="flex flex-wrap gap-2">
            {property.amenities.map((amenity) => (
              <span
                key={amenity}
                className="inline-flex items-center px-4 py-2 rounded-lg bg-neutral-50 text-neutral-700 text-sm"
              >
                {amenity.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

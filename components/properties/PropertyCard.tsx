'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Bed, Bath, Maximize, ChevronRight } from 'lucide-react';
import { formatPrice, formatArea } from '@/lib/utils/format';
import { Property } from '@/types';

interface PropertyCardProps {
  property: Property;
  priority?: boolean;
}

export function PropertyCard({ property, priority = false }: PropertyCardProps) {
  const operationLabel = property.operation === 'venta' ? 'Venta' : 'Arriendo';
  const operationColor = property.operation === 'venta' ? 'bg-green-500' : 'bg-blue-500';

  return (
    <Link href={`/propiedades/${property.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
        {/* Image */}
        <div className="relative aspect-[4/3] bg-gradient-to-br from-neutral-200 to-neutral-300 overflow-hidden">
          {/* Badge */}
          <div className="absolute top-4 left-4 z-10">
            <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold text-white ${operationColor}`}>
              {operationLabel}
            </span>
          </div>

          {/* Featured Badge */}
          {property.tags.includes('destacado') && (
            <div className="absolute top-4 right-4 z-10">
              <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-500 text-white">
                Destacado
              </span>
            </div>
          )}

          {/* Property Image */}
          <Image
            src={property.featuredImage}
            alt={property.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {/* Price Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
            <div className="text-2xl font-bold text-white">
              {formatPrice(property.price, property.currency)}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Title */}
          <h3 className="text-lg font-bold text-neutral-900 mb-3 line-clamp-2 group-hover:text-primary transition-colors min-h-[3.5rem]">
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
          <div className="flex items-center gap-4 text-sm text-neutral-600 mb-4">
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

          {/* Link */}
          <div className="flex items-center text-primary font-medium text-sm group-hover:translate-x-1 transition-transform">
            Ver más detalles
            <ChevronRight className="h-4 w-4 ml-1" />
          </div>
        </div>
      </div>
    </Link>
  );
}

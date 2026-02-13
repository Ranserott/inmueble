export type PropertyType = 'casa' | 'departamento' | 'oficina' | 'terreno' | 'comercial' | 'industrial';
export type OperationType = 'venta' | 'arriendo';
export type PropertyStatus = 'disponible' | 'vendido' | 'arrendado' | 'reservado';

export interface Property {
  id: string;
  title: string;
  description: string;
  type: PropertyType;
  operation: OperationType;
  status: PropertyStatus;
  price: number;
  currency: 'CLP' | 'UF';
  address: {
    street: string;
    number: string;
    commune: string;
    city: string;
    region: string;
  };
  location: {
    lat: number;
    lng: number;
  };
  features: {
    bedrooms?: number;
    bathrooms?: number;
    builtArea?: number;
    totalArea?: number;
    parkingSpaces?: number;
    floor?: number;
    furnished?: boolean;
    hasPool?: boolean;
    hasGarden?: boolean;
    hasTerrace?: boolean;
    yearBuilt?: number;
  };
  images: string[];
  featuredImage: string;
  amenities: string[];
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  code: string;
}

export interface PropertyCardProps {
  property: Property;
  priority?: boolean;
}

export interface PropertyFilters {
  operation?: OperationType;
  type?: PropertyType;
  commune?: string[];
  priceMin?: number;
  priceMax?: number;
  bedrooms?: number;
  bathrooms?: number;
  minArea?: number;
  maxArea?: number;
  amenities?: string[];
  featured?: boolean;
}

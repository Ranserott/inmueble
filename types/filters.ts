import { PropertyFilters as BasePropertyFilters, PropertyType, OperationType } from './property';

export interface FilterOption {
  value: string;
  label: string;
}

export interface PropertyFilters extends BasePropertyFilters {}

export interface FilterState extends PropertyFilters {
  page?: number;
  limit?: number;
  sort?: 'price-asc' | 'price-desc' | 'newest' | 'oldest' | 'area-asc' | 'area-desc';
}

export const PROPERTY_TYPES: FilterOption[] = [
  { value: 'casa', label: 'Casa' },
  { value: 'departamento', label: 'Departamento' },
  { value: 'oficina', label: 'Oficina' },
  { value: 'terreno', label: 'Terreno' },
  { value: 'comercial', label: 'Comercial' },
  { value: 'industrial', label: 'Industrial' },
];

export const OPERATION_TYPES: FilterOption[] = [
  { value: 'venta', label: 'Venta' },
  { value: 'arriendo', label: 'Arriendo' },
];

export const COMMUNES: FilterOption[] = [
  { value: 'las-condes', label: 'Las Condes' },
  { value: 'vitacura', label: 'Vitacura' },
  { value: 'lo-barnechea', label: 'Lo Barnechea' },
  { value: 'providencia', label: 'Providencia' },
  { value: 'santiago', label: 'Santiago Centro' },
  { value: 'nunoa', label: 'Ñuñoa' },
];

export const BEDROOM_OPTIONS: FilterOption[] = [
  { value: '1', label: '1+ Dormitorios' },
  { value: '2', label: '2+ Dormitorios' },
  { value: '3', label: '3+ Dormitorios' },
  { value: '4', label: '4+ Dormitorios' },
  { value: '5', label: '5+ Dormitorios' },
];

export const BATHROOM_OPTIONS: FilterOption[] = [
  { value: '1', label: '1+ Baños' },
  { value: '2', label: '2+ Baños' },
  { value: '3', label: '3+ Baños' },
  { value: '4', label: '4+ Baños' },
];

export const AMENITY_OPTIONS: FilterOption[] = [
  { value: 'pool', label: 'Piscina' },
  { value: 'garden', label: 'Jardín' },
  { value: 'terrace', label: 'Terraza' },
  { value: 'parking', label: 'Estacionamiento' },
  { value: 'furnished', label: 'Amoblado' },
  { value: 'gym', label: 'Gimnasio' },
];

export const PRICE_RANGES_VENTA: FilterOption[] = [
  { value: '0-100000000', label: 'Hasta $100M' },
  { value: '100000000-200000000', label: '$100M - $200M' },
  { value: '200000000-500000000', label: '$200M - $500M' },
  { value: '500000000-1000000000', label: '$500M - $1.000M' },
  { value: '1000000000-999999999999', label: 'Más de $1.000M' },
];

export const PRICE_RANGES_ARRIENDO: FilterOption[] = [
  { value: '0-300000', label: 'Hasta $300.000' },
  { value: '300000-500000', label: '$300.000 - $500.000' },
  { value: '500000-800000', label: '$500.000 - $800.000' },
  { value: '800000-1200000', label: '$800.000 - $1.200.000' },
  { value: '1200000-999999999', label: 'Más de $1.200.000' },
];

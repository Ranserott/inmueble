'use client';

import { useState } from 'react';
import { X, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { PROPERTY_TYPES, OPERATION_TYPES, COMMUNES, BEDROOM_OPTIONS, BATHROOM_OPTIONS } from '@/types';
import { cn } from '@/lib/utils/cn';

interface PropertyFiltersProps {
  onFiltersChange: (filters: any) => void;
  activeFilterCount: number;
}

export function PropertyFilters({ onFiltersChange, activeFilterCount }: PropertyFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<any>({
    operation: '',
    type: '',
    commune: '',
    bedrooms: '',
    bathrooms: '',
    priceMin: '',
    priceMax: '',
  });

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);

    // Convert filters for API
    const apiFilters: any = {};
    if (newFilters.operation) apiFilters.operation = newFilters.operation;
    if (newFilters.type) apiFilters.type = newFilters.type;
    if (newFilters.commune) apiFilters.commune = [newFilters.commune];
    if (newFilters.bedrooms) apiFilters.bedrooms = parseInt(newFilters.bedrooms);
    if (newFilters.bathrooms) apiFilters.bathrooms = parseInt(newFilters.bathrooms);
    if (newFilters.priceMin) apiFilters.priceMin = parseInt(newFilters.priceMin);
    if (newFilters.priceMax) apiFilters.priceMax = parseInt(newFilters.priceMax);

    onFiltersChange(apiFilters);
  };

  const clearFilters = () => {
    const emptyFilters = {
      operation: '',
      type: '',
      commune: '',
      bedrooms: '',
      bathrooms: '',
      priceMin: '',
      priceMax: '',
    };
    setFilters(emptyFilters);
    onFiltersChange({});
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed bottom-20 left-4 z-40 flex items-center space-x-2 px-4 py-3 rounded-xl bg-secondary text-white shadow-lg hover:bg-secondary-600 transition-colors"
      >
        <SlidersHorizontal className="h-5 w-5" />
        <span className="font-medium">Filtros</span>
        {activeFilterCount > 0 && (
          <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-secondary text-xs font-bold">
            {activeFilterCount}
          </span>
        )}
      </button>

      {/* Filters Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-full sm:w-80 bg-white shadow-xl transition-transform duration-300 lg:sticky lg:top-20 lg:h-fit lg:shadow-lg lg:transition-none lg:z-0 lg:block lg:w-72',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-neutral-200">
            <h2 className="text-xl font-bold text-neutral-900">Filtros</h2>
            <div className="flex items-center space-x-2">
              {activeFilterCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary hover:text-primary-600 transition-colors"
                >
                  Limpiar
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="lg:hidden p-2 rounded-lg text-neutral-700 hover:bg-neutral-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            {/* Operation Type */}
            <Select
              label="Tipo de operación"
              options={[{ value: '', label: 'Todos' }, ...OPERATION_TYPES]}
              value={filters.operation}
              onChange={(e) => handleFilterChange('operation', e.target.value)}
            />

            {/* Property Type */}
            <Select
              label="Tipo de propiedad"
              options={[{ value: '', label: 'Todos' }, ...PROPERTY_TYPES]}
              value={filters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
            />

            {/* Commune */}
            <Select
              label="Comuna"
              options={[{ value: '', label: 'Todas' }, ...COMMUNES]}
              value={filters.commune}
              onChange={(e) => handleFilterChange('commune', e.target.value)}
            />

            {/* Bedrooms */}
            <Select
              label="Dormitorios"
              options={[{ value: '', label: 'Cualquiera' }, ...BEDROOM_OPTIONS]}
              value={filters.bedrooms}
              onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
            />

            {/* Bathrooms */}
            <Select
              label="Baños"
              options={[{ value: '', label: 'Cualquiera' }, ...BATHROOM_OPTIONS]}
              value={filters.bathrooms}
              onChange={(e) => handleFilterChange('bathrooms', e.target.value)}
            />

            {/* Price Range */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                Rango de precio (CLP)
              </label>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  placeholder="Mín"
                  type="number"
                  value={filters.priceMin}
                  onChange={(e) => handleFilterChange('priceMin', e.target.value)}
                />
                <Input
                  placeholder="Máx"
                  type="number"
                  value={filters.priceMax}
                  onChange={(e) => handleFilterChange('priceMax', e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

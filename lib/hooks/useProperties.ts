'use client';

import { useState, useMemo, useEffect } from 'react';
import { Property, PropertyFilters as PropertyFiltersType } from '@/types';

export function useProperties(initialProperties: Property[] = []) {
  const [properties] = useState<Property[]>(initialProperties);
  const [filters, setFilters] = useState<PropertyFiltersType>({});
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const itemsPerPage = 12;

  const filteredProperties = useMemo(() => {
    let filtered = [...properties];

    if (filters.operation) {
      filtered = filtered.filter(p => p.operation === filters.operation);
    }

    if (filters.type) {
      filtered = filtered.filter(p => p.type === filters.type);
    }

    if (filters.commune && filters.commune.length > 0) {
      filtered = filtered.filter(p => filters.commune!.includes(p.address.commune.toLowerCase().replace(/\s+/g, '-')));
    }

    if (filters.priceMin !== undefined) {
      filtered = filtered.filter(p => p.price >= filters.priceMin!);
    }

    if (filters.priceMax !== undefined) {
      filtered = filtered.filter(p => p.price <= filters.priceMax!);
    }

    if (filters.bedrooms !== undefined) {
      filtered = filtered.filter(p => (p.features.bedrooms || 0) >= filters.bedrooms!);
    }

    if (filters.bathrooms !== undefined) {
      filtered = filtered.filter(p => (p.features.bathrooms || 0) >= filters.bathrooms!);
    }

    if (filters.minArea !== undefined) {
      filtered = filtered.filter(p => (p.features.builtArea || 0) >= filters.minArea!);
    }

    if (filters.maxArea !== undefined) {
      filtered = filtered.filter(p => (p.features.builtArea || 0) <= filters.maxArea!);
    }

    if (filters.featured) {
      filtered = filtered.filter(p => p.tags.includes('destacado'));
    }

    return filtered;
  }, [properties, filters]);

  const paginatedProperties = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return filteredProperties.slice(start, start + itemsPerPage);
  }, [filteredProperties, page]);

  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);

  const updateFilter = (key: keyof PropertyFiltersType, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({});
    setPage(1);
  };

  const hasActiveFilters = Object.keys(filters).some(key => {
    const value = filters[key as keyof PropertyFiltersType];
    if (value === undefined || value === null) return false;
    if (Array.isArray(value)) return value.length > 0;
    return true;
  });

  return {
    properties: filteredProperties,
    paginatedProperties,
    isLoading,
    filters,
    page,
    totalPages,
    totalCount: filteredProperties.length,
    updateFilter,
    setFilters,
    clearFilters,
    setPage,
    hasActiveFilters,
    itemsPerPage,
  };
}

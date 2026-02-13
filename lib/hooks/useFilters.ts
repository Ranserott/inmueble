'use client';

import { useState, useEffect } from 'react';
import { PropertyFilters as PropertyFiltersType } from '@/types';

export function useFilters(initialFilters?: PropertyFiltersType) {
  const [filters, setFilters] = useState<PropertyFiltersType>(initialFilters || {});

  useEffect(() => {
    if (initialFilters) {
      setFilters(initialFilters);
    }
  }, [initialFilters]);

  const updateFilter = <K extends keyof PropertyFiltersType>(
    key: K,
    value: PropertyFiltersType[K]
  ) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const updateMultipleFilters = (updates: Partial<PropertyFiltersType>) => {
    setFilters(prev => ({ ...prev, ...updates }));
  };

  const clearFilter = (key: keyof PropertyFiltersType) => {
    setFilters(prev => {
      const newFilters = { ...prev };
      delete newFilters[key];
      return newFilters;
    });
  };

  const clearAllFilters = () => {
    setFilters({});
  };

  const hasActiveFilters = Object.keys(filters).some(key => {
    const value = filters[key as keyof PropertyFiltersType];
    if (value === undefined || value === null) return false;
    if (Array.isArray(value)) return value.length > 0;
    return true;
  });

  const getActiveFilterCount = () => {
    return Object.keys(filters).filter(key => {
      const value = filters[key as keyof PropertyFiltersType];
      if (value === undefined || value === null) return false;
      if (Array.isArray(value)) return value.length > 0;
      return true;
    }).length;
  };

  return {
    filters,
    setFilters,
    updateFilter,
    updateMultipleFilters,
    clearFilter,
    clearAllFilters,
    hasActiveFilters,
    getActiveFilterCount,
  };
}

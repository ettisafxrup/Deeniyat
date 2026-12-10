import { FAMILY_LABELS, getFromPrice } from '../../data/catalog';
import type { Attar, Family } from '../../data/types';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name';

export type CatalogFilters = {
  query: string;
  family: Family | 'all';
  premiumOnly: boolean;
  sort: SortOption;
};

const includes = (value: string, query: string): boolean =>
  value.toLowerCase().includes(query);

export const filterAttars = (attars: Attar[], filters: CatalogFilters): Attar[] => {
  const query = filters.query.trim().toLowerCase();

  const results = attars.filter((attar) => {
    if (filters.family !== 'all' && attar.family !== filters.family) return false;
    if (filters.premiumOnly && !attar.isPremium) return false;
    if (!query) return true;

    return (
      includes(attar.name, query) ||
      includes(attar.nameBn, query) ||
      includes(attar.character, query) ||
      includes(attar.description, query) ||
      includes(FAMILY_LABELS[attar.family], query) ||
      (attar.isPremium && 'premium'.includes(query))
    );
  });

  switch (filters.sort) {
    case 'price-asc':
      return [...results].sort((a, b) => getFromPrice(a) - getFromPrice(b));
    case 'price-desc':
      return [...results].sort((a, b) => getFromPrice(b) - getFromPrice(a));
    case 'name':
      return [...results].sort((a, b) => a.name.localeCompare(b.name));
    default:
      return results;
  }
};

/**
 * usePies Hook - React hook for pie data management
 */

import { useCallback } from 'react';
import { Pie, UsePiesReturn } from '../types/pie';
import { pieService } from '../services/pieService';
import { useAsyncFetch } from './useAsyncFetch';

const EMPTY_PIES: Pie[] = [];

export const usePies = (category?: string): UsePiesReturn => {
  const fetcher = useCallback(() => pieService.getPies(category), [category]);
  const { data, loading, error, refetch } = useAsyncFetch<Pie[]>(
    fetcher,
    EMPTY_PIES,
    [category],
    'Failed to fetch pies'
  );

  return { pies: data, loading, error, refetch };
};

export const useMonthlyPies = (): UsePiesReturn => {
  const fetcher = useCallback(() => pieService.getMonthlyPies(), []);
  const { data, loading, error, refetch } = useAsyncFetch<Pie[]>(
    fetcher,
    EMPTY_PIES,
    [],
    'Failed to fetch monthly pies'
  );

  return { pies: data, loading, error, refetch };
};

export const useSearchPies = (query: string, category?: string): UsePiesReturn => {
  const enabled = query.trim().length > 0;
  const fetcher = useCallback(() => pieService.searchPies(query, category), [query, category]);

  const { data, loading, error, refetch } = useAsyncFetch<Pie[]>(
    fetcher,
    EMPTY_PIES,
    [query, category],
    'Failed to search pies',
    enabled
  );

  return { pies: data, loading, error, refetch };
};

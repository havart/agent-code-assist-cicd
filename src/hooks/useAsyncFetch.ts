/**
 * Generic async data-fetching hook
 * Shared loading/error/refetch pattern used by pie data hooks
 */

import { useState, useEffect, useCallback, DependencyList } from 'react';

export interface UseAsyncFetchReturn<T> {
  data: T;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useAsyncFetch<T>(
  fetcher: () => Promise<T>,
  initialData: T,
  deps: DependencyList,
  errorMessage: string,
  enabled = true
): UseAsyncFetchReturn<T> {
  const [data, setData] = useState<T>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    if (!enabled) {
      setData(initialData);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await fetcher();
      setData(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : errorMessage;
      setError(message);
      console.error(errorMessage, err);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading: enabled ? loading : false,
    error,
    refetch: fetchData,
  };
}

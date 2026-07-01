import { useState, useEffect, useCallback } from 'react';
import type { HelloResponse, ApiError } from '../services/api';
import { apiService } from '../services/api';

interface UseHelloReturn {
  data: HelloResponse | null;
  loading: boolean;
  error: ApiError | null;
  lastUpdated: Date | null;
  refresh: () => Promise<void>;
}

export function useHello(autoRefresh: boolean = true): UseHelloReturn {
  const [data, setData] = useState<HelloResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<ApiError | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchHello = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await apiService.getHello();
      setData(result);
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      setError(err as ApiError);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHello();

    let intervalId: number | null = null;
    
    if (autoRefresh) {
      intervalId = window.setInterval(fetchHello, 30000); // Refresh every 30 seconds
    }

    return () => {
      if (intervalId) {
        window.clearInterval(intervalId);
      }
    };
  }, [fetchHello, autoRefresh]);

  return {
    data,
    loading,
    error,
    lastUpdated,
    refresh: fetchHello,
  };
}

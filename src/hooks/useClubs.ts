// src/hooks/useClubs.ts
import { useState, useEffect, useCallback } from 'react';
import { DataRepository } from '@/services/api/repository';

export const useClubs = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    try {
      const response = await DataRepository.getClubs();
      setData(response as any[]);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, []);

  return { data, loading, error, refetch };
};

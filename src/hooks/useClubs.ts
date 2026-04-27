// src/hooks/useClubs.ts
import { useState, useEffect } from 'react';
import { clubRepository } from '@/repositories/clubRepository';

export const useClubs = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  const refetch = async () => {
    setLoading(true);
    try {
      const response = await clubRepository.getClubs();
      setData(response.data as any[]);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refetch();
  }, []);

  return { data, loading, error, refetch };
};

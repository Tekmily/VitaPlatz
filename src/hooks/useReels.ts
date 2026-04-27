// src/hooks/useReels.ts
import { useState, useEffect } from 'react';
import { reelsRepository } from '@/repositories/reelsRepository';

export const useReels = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  const refetch = async () => {
    setLoading(true);
    try {
      const response = await reelsRepository.getReels();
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

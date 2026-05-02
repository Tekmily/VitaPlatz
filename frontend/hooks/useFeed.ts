// src/hooks/useFeed.ts
import { useState, useEffect } from 'react';
import { feedRepository } from '@/repositories/feedRepository';

export const useFeed = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  const refetch = async () => {
    setLoading(true);
    try {
      const response = await feedRepository.getFeed();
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

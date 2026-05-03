// src/hooks/useFeed.ts
import { useState, useEffect } from 'react';
import { feedRepository } from '@/repositories/feedRepository';
import { useAuth } from '@/context/AuthContext';

export const useFeed = () => {
  const { currentUser } = useAuth();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  const refetch = async () => {
    setLoading(true);
    try {
      const response = await feedRepository.getFeed(currentUser?.id || '1');
      setData(response as any[]);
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

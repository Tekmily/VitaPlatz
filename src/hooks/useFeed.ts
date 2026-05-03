// src/hooks/useFeed.ts
import { useState, useEffect, useCallback } from 'react';
import { DataRepository } from '@/services/api/repository';
import { useAuth } from '@/context/AuthContext';

export const useFeed = () => {
  const { currentUser } = useAuth();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    try {
      const response = await DataRepository.getFeed(currentUser?.id || '1');
      setData(response as any[]);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [currentUser?.id]);

  useEffect(() => {
    refetch();
  }, []);

  return { data, loading, error, refetch };
};

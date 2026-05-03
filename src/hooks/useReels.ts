// src/hooks/useReels.ts
import { useState, useEffect, useCallback } from 'react';
import { DataRepository } from '@/services/api/repository';
import { useAuth } from '@/context/AuthContext';

export const useReels = () => {
  const { currentUser } = useAuth();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    try {
      const response = await DataRepository.getFeed(currentUser?.id || '1');
      // Filter for reels if the API returns mixed content
      const reels = response.filter((item: any) => item.type === 'reel');
      setData(reels);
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

// src/hooks/useReels.ts
import { useState, useEffect } from 'react';
import { reelsRepository } from '@/repositories/reelsRepository';
import { useAuth } from '@/context/AuthContext';

export const useReels = () => {
  const { currentUser } = useAuth();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  const refetch = async () => {
    setLoading(true);
    try {
      const response = await reelsRepository.getReels(currentUser?.id || '1');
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

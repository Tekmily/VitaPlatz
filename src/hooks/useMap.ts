// src/hooks/useMap.ts
import { useState, useEffect, useCallback } from 'react';
import { DataRepository } from '@/services/api/repository';

export const useMap = () => {
  const [config, setConfig] = useState<any>({
    center: [41.0082, 28.9784],
    zoom: 12,
    theme: 'dark'
  });
  const [fields, setFields] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    try {
      const courts = await DataRepository.getCourts();
      setFields(courts);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, []);

  return { config, fields, loading, error, refetch };
};

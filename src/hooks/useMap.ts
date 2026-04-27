// src/hooks/useMap.ts
import { useState, useEffect } from 'react';
import { mapRepository } from '@/repositories/mapRepository';

export const useMap = () => {
  const [config, setConfig] = useState<any>(null);
  const [fields, setFields] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  const refetch = async () => {
    setLoading(true);
    try {
      const [configRes, fieldsRes] = await Promise.all([
        mapRepository.getConfig(),
        mapRepository.getFields()
      ]);
      setConfig(configRes.data as any);
      setFields((fieldsRes.data as any).fields);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refetch();
  }, []);

  return { config, fields, loading, error, refetch };
};

// src/repositories/mapRepository.ts
import { dataProvider } from '@/api/dataProvider';

export const mapRepository = {
  getConfig: async () => await dataProvider.get('/map/config'),
  getFields: async () => await dataProvider.get('/map/fields'),
};

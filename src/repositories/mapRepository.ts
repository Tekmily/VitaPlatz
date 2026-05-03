// src/repositories/mapRepository.ts
import { DataRepository } from '@/services/api/repository';

export const mapRepository = {
  getCourts: async () => {
    return await DataRepository.getCourts();
  },
  getConfig: async () => {
    return {
      data: {
        center: { lat: 41.0082, lng: 28.9784 },
        zoom: 12
      }
    };
  },
  getFields: async () => {
    const courts = await DataRepository.getCourts();
    return {
      data: {
        fields: courts
      }
    };
  }
};

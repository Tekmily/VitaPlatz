// src/repositories/mapRepository.ts
export const mapRepository = {
  getConfig: async () => {
    const response = await fetch('/api/v1/map/config');
    const json = await response.json();
    return json.data;
  },
  getFields: async () => {
    const response = await fetch('/api/v1/map/fields');
    const json = await response.json();
    return json.data;
  },
};

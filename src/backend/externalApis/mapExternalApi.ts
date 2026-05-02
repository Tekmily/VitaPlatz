// src/backend/externalApis/mapExternalApi.ts

export const mapExternalApi = {
  getMapConfig: async () => ({
    center: [51.505, -0.09],
    zoom: 13,
  }),
  getFields: async () => ({
    fields: [
      {
        id: 'f1',
        name: 'Berlin Football Arena',
        sportType: 'football',
        lat: 52.52,
        lng: 13.405,
        price: 50,
        availability: true
      }
    ]
  })
};

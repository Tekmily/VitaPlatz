// src/repositories/clubRepository.ts
export const clubRepository = {
  getClubs: async () => {
    const response = await fetch('/api/v1/clubs');
    const json = await response.json();
    return json.data;
  }
};

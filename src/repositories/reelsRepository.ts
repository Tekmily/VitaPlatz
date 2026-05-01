// src/repositories/reelsRepository.ts
export const reelsRepository = {
  getReels: async () => {
    const response = await fetch('/api/v1/reels');
    const json = await response.json();
    return json.data;
  }
};

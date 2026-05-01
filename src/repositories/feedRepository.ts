// src/repositories/feedRepository.ts
export const feedRepository = {
  getFeed: async () => {
    const response = await fetch('/api/v1/feed');
    const json = await response.json();
    return json.data;
  }
};

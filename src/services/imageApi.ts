export async function fetchImages(query: string, count: number = 3): Promise<string[]> {
  const env = (import.meta as any).env || process.env;
  const unsplashKey = env.VITE_UNSPLASH_ACCESS_KEY || 'UNSPLASH_ACCESS_KEY';
  const pixabayKey = env.VITE_PIXABAY_API_KEY || 'PIXABAY_API_KEY';
  const pexelsKey = env.VITE_PEXELS_API_KEY || 'PEXELS_API_KEY';

  let images: string[] = [];

  // 1. Unsplash
  try {
    let resp = await fetch(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=${count}&client_id=${unsplashKey}`);
    if (resp.ok) {
      let data = await resp.json();
      if (data.results && data.results.length > 0) {
        images = [...images, ...data.results.map((r: any) => r.urls.regular)];
      }
    } else {
      console.warn(`Unsplash API warning: ${resp.status}`);
    }
  } catch (e) {
    console.warn('Unsplash fetch failed, falling back...');
  }

  if (images.length >= count) return images.slice(0, count);

  // 2. Pixabay
  try {
    let resp = await fetch(`https://pixabay.com/api/?key=${pixabayKey}&q=${encodeURIComponent(query)}&image_type=photo&per_page=${count}&category=sports`);
    if (resp.ok) {
      let data = await resp.json();
      if (data.hits && data.hits.length > 0) {
        images = [...images, ...data.hits.map((h: any) => h.largeImageURL)];
      }
    } else {
      console.warn(`Pixabay API warning: ${resp.status}`);
    }
  } catch (e) {
    console.warn('Pixabay fetch failed, falling back...');
  }

  if (images.length >= count) return images.slice(0, count);

  // 3. Pexels
  try {
    let resp = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=${count}`, {
      headers: { 'Authorization': pexelsKey }
    });
    if (resp.ok) {
      let data = await resp.json();
      if (data.photos && data.photos.length > 0) {
        images = [...images, ...data.photos.map((p: any) => p.src.large)];
      }
    } else {
      console.warn(`Pexels API warning: ${resp.status}`);
    }
  } catch (e) {
    console.warn('Pexels fetch failed, falling back...');
  }

  // Fallback to Picsum if not enough images
  while (images.length < count) {
    images.push(`https://picsum.photos/seed/${encodeURIComponent(query)}_${images.length}/800/600`);
  }

  return images.slice(0, count);
}

export async function fetchFirstImage(query: string): Promise<string | null> {
  const env = (import.meta as any).env || process.env;
  const unsplashKey = env.VITE_UNSPLASH_ACCESS_KEY || 'UNSPLASH_ACCESS_KEY';
  const pixabayKey = env.VITE_PIXABAY_API_KEY || 'PIXABAY_API_KEY';
  const pexelsKey = env.VITE_PEXELS_API_KEY || 'PEXELS_API_KEY';

  // 1. Unsplash
  try {
    let resp = await fetch(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1&client_id=${unsplashKey}`);
    if (resp.ok) {
      let data = await resp.json();
      if (data.results && data.results.length > 0) {
        return data.results[0].urls.regular; // fotoğrafın orta boy url'si
      }
    } else {
      console.warn(`Unsplash API warning: ${resp.status}`);
    }
  } catch (e) {
    console.warn('Unsplash fetch failed, falling back...');
  }

  // 2. Pixabay
  try {
    let resp = await fetch(`https://pixabay.com/api/?key=${pixabayKey}&q=${encodeURIComponent(query)}&image_type=photo&per_page=3&category=sports`);
    if (resp.ok) {
      let data = await resp.json();
      if (data.hits && data.hits.length > 0) {
        return data.hits[0].largeImageURL;
      }
    } else {
      console.warn(`Pixabay API warning: ${resp.status}`);
    }
  } catch (e) {
    console.warn('Pixabay fetch failed, falling back...');
  }

  // 3. Pexels
  try {
    let resp = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1`, {
      headers: { 'Authorization': pexelsKey }
    });
    if (resp.ok) {
      let data = await resp.json();
      if (data.photos && data.photos.length > 0) {
        return data.photos[0].src.large; // büyük boy url
      }
    } else {
      console.warn(`Pexels API warning: ${resp.status}`);
    }
  } catch (e) {
    console.warn('Pexels fetch failed, falling back...');
  }

  // Fallback to Picsum
  return `https://picsum.photos/seed/${encodeURIComponent(query)}/800/600`;
}

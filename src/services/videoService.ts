/**
 * PURPOSE:
 * Dış API'ler (Pexels, Pixabay, TheSportsDB) üzerinden video, görsel ve logo verilerini çeker.
 * 
 * WHY:
 * Uygulama içindeki demo içeriklerin (reels, gönderi medyaları, kulüp logoları)
 * dinamik ve gerçekçi görünmesini sağlamak için gereklidir.
 * 
 * HOW:
 * - `fetch` API kullanarak ilgili servislerin endpoint'lerine istek atar.
 * - API anahtarlarını environment değişkenlerinden (`import.meta.env`) alır.
 * - Bir servis başarısız olursa (fallback) diğerine geçer.
 * 
 * CONTEXT:
 * Bileşenler (örn. Reels, Feed) medya yüklemek istediklerinde bu servisi çağırır.
 */

const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY || '';
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_KEY || '';

// Simple in-memory cache to prevent redundant API calls during the same session.
const cache: Record<string, string | null> = {};

/**
 * PURPOSE:
 * Verilen arama sorgusuna göre yatay (landscape) veya standart formatta video URL'si döndürür.
 * 
 * HOW:
 * Önce Pixabay API'sini dener, başarısız olursa Pexels API'sine düşer (fallback).
 * Sonuçları cache'ler.
 */
export async function getVideo(query: string): Promise<string | null> {
  const cacheKey = `video_${query}`;
  if (cache[cacheKey] !== undefined) return cache[cacheKey];

  // Primary: Pixabay
  if (PIXABAY_KEY) {
    try {
      const res = await fetch(
        `https://pixabay.com/api/videos/?key=${PIXABAY_KEY}&q=${encodeURIComponent(query)}`
      );
      if (res.ok) {
        const data = await res.json();
        if (data.hits?.length) {
          const videos = data.hits[0].videos;
          const url = videos.large?.url || videos.medium?.url || videos.small?.url;
          cache[cacheKey] = url;
          return url;
        }
      }
    } catch (err) {
      console.warn("Pixabay Video fetch failed, falling back...");
    }
  }

  // Fallback: Pexels
  try {
    const res = await fetch(
      `https://api.pexels.com/v1/videos/search?query=${encodeURIComponent(query)}&per_page=1`,
      { headers: { Authorization: PEXELS_KEY } }
    );
    if (res.ok) {
      const data = await res.json();
      if (data.videos?.length && data.videos[0].video_files?.length) {
        const sortedFiles = data.videos[0].video_files.sort((a: any, b: any) => b.width - a.width);
        const url = sortedFiles[0].link;
        cache[cacheKey] = url;
        return url;
      }
    }
  } catch (err) {
    console.warn("Pexels Video fetch failed");
  }

  cache[cacheKey] = null;
  return null;
}

// =======================
// 📱 SHORT VIDEO (REELS)
// =======================
/**
 * PURPOSE:
 * Reels ve Hikayeler için dikey (portrait) formatta video URL'si döndürür.
 */
export async function getShortVideo(query: string): Promise<string | null> {
  const cacheKey = `short_${query}`;
  if (cache[cacheKey] !== undefined) return cache[cacheKey];

  // Primary: Pixabay
  if (PIXABAY_KEY) {
    try {
      const res = await fetch(
        `https://pixabay.com/api/videos/?key=${PIXABAY_KEY}&q=${encodeURIComponent(query)}&video_type=film`
      );
      if (res.ok) {
        const data = await res.json();
        if (data.hits?.length) {
          const videos = data.hits[0].videos;
          const url = videos.large?.url || videos.medium?.url || videos.small?.url;
          cache[cacheKey] = url;
          return url;
        }
      }
    } catch (err) {
      console.warn("Pixabay Short Video fetch failed");
    }
  }

  // Fallback: Pexels
  try {
    const res = await fetch(
      `https://api.pexels.com/v1/videos/search?query=${encodeURIComponent(query)}&orientation=portrait&per_page=1`,
      { headers: { Authorization: PEXELS_KEY } }
    );
    if (res.ok) {
      const data = await res.json();
      if (data.videos?.length && data.videos[0].video_files?.length) {
        const sortedFiles = data.videos[0].video_files.sort((a: any, b: any) => b.width - a.width);
        const url = sortedFiles[0].link;
        cache[cacheKey] = url;
        return url;
      }
    }
  } catch (err) {
    console.warn("Pexels Short Video fetch failed");
  }

  return await getVideo(query);
}

// =======================
// 🖼️ FOTOĞRAF
// =======================
/**
 * PURPOSE:
 * Verilen arama sorgusuna göre yüksek çözünürlüklü görsel URL'si döndürür.
 */
export async function getImage(query: string): Promise<string | null> {
  const cacheKey = `image_${query}`;
  if (cache[cacheKey] !== undefined) return cache[cacheKey];

  try {
    const res = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1`,
      { headers: { Authorization: PEXELS_KEY } }
    );
    if (res.ok) {
      const data = await res.json();
      if (data.photos?.length) {
        const url = data.photos[0].src.large;
        cache[cacheKey] = url;
        return url;
      }
    }
  } catch (err) {
    console.warn("Pexels Image fetch failed, falling back...");
  }

  if (PIXABAY_KEY) {
    try {
      const res = await fetch(
        `https://pixabay.com/api/?key=${PIXABAY_KEY}&q=${encodeURIComponent(query)}&image_type=photo`
      );
      if (res.ok) {
        const data = await res.json();
        if (data.hits?.length) {
          const url = data.hits[0].largeImageURL;
          cache[cacheKey] = url;
          return url;
        }
      }
    } catch (err) {
      console.warn("Pixabay Image fetch failed, falling back...");
    }
  }

  const fallbackUrl = `https://picsum.photos/seed/${encodeURIComponent(query)}/800/600`;
  cache[cacheKey] = fallbackUrl;
  return fallbackUrl;
}

/**
 * PURPOSE:
 * Verilen sorguyla birden fazla resim getirir. Court detaylarında kullanılır.
 */
export async function fetchImages(query: string, count: number = 3): Promise<string[]> {
  const unsplashKey = import.meta.env.VITE_UNSPLASH_KEY || '';
  const pixabayKey = import.meta.env.VITE_PIXABAY_KEY || '';
  const pexelsKey = import.meta.env.VITE_PEXELS_KEY || '';

  let images: string[] = [];

  try {
    let resp = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=${count}`, {
      headers: { 'Authorization': pexelsKey }
    });
    if (resp.ok) {
      let data = await resp.json();
      if (data.photos && data.photos.length > 0) {
        images = [...images, ...data.photos.map((p: any) => p.src.large)];
      }
    }
  } catch (e) {
    console.warn('Pexels fetch failed...');
  }

  if (images.length >= count) return images.slice(0, count);

  try {
    let resp = await fetch(`https://pixabay.com/api/?key=${pixabayKey}&q=${encodeURIComponent(query)}&image_type=photo&per_page=${count}&category=sports`);
    if (resp.ok) {
      let data = await resp.json();
      if (data.hits && data.hits.length > 0) {
        images = [...images, ...data.hits.map((h: any) => h.largeImageURL)];
      }
    }
  } catch (e) {
    console.warn('Pixabay fetch failed...');
  }

  while (images.length < count) {
    images.push(`https://picsum.photos/seed/${encodeURIComponent(query)}_${images.length}/800/600`);
  }

  return images.slice(0, count);
}

/**
 * PURPOSE:
 * Akıllı video getirici. (Eski bileşenlerle uyumluluk için tutulmuştur).
 */
export async function getVideoSmart(query = "stadium"): Promise<string | null> {
  return await getVideo(query);
}

/**
 * PURPOSE:
 * TheSportsDB API'sini kullanarak verilen kulüp/takım ismine ait logo URL'sini döndürür.
 * API başarısız olursa, isim baş harflerinden oluşan jenerik bir avatar döner.
 */
export async function getTeamLogo(teamName: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://www.thesportsdb.com/api/v1/json/3/searchteams.php?t=${encodeURIComponent(teamName)}`
    );
    if (res.ok) {
      const data = await res.json();
      if (data.teams && data.teams.length > 0) {
        return data.teams[0].strTeamBadge;
      }
    }
  } catch (error) {
    console.warn(`Failed to fetch logo for team: ${teamName}`, error);
  }
  
  // Fallback to a generic sports icon or initial-based logo if API fails
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(teamName)}&background=random&color=fff&size=128`;
}

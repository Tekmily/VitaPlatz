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

const PEXELS_KEY = (import.meta as any).env.VITE_PEXELS_API_KEY || "vm17B5v2LvF9Q5n24LolqhbLx8nAOzpZoMeDesqcwgNGOn48YqwknBwN";
const PIXABAY_KEY = (import.meta as any).env.VITE_PIXABAY_API_KEY || "48619609-af38b3f146887737c64c49670"; // Use env if available, otherwise use provided key

// =======================
// 🎬 VIDEO (NORMAL)
// =======================
/**
 * PURPOSE:
 * Verilen arama sorgusuna göre yatay (landscape) veya standart formatta video URL'si döndürür.
 * 
 * HOW:
 * Önce Pixabay API'sini dener, başarısız olursa Pexels API'sine düşer (fallback).
 */
export async function getVideo(query: string): Promise<string | null> {
  // Primary: Pixabay (as requested by user)
  if (PIXABAY_KEY) {
    try {
      const res = await fetch(
        `https://pixabay.com/api/videos/?key=${PIXABAY_KEY}&q=${encodeURIComponent(query)}`
      );
      if (res.ok) {
        const data = await res.json();
        if (data.hits?.length) {
          const videos = data.hits[0].videos;
          return videos.large?.url || videos.medium?.url || videos.small?.url;
        }
      } else {
        console.warn(`Pixabay Video API warning: ${res.status}`);
      }
    } catch (err) {
      console.warn("Pixabay Video fetch failed, falling back to Pexels...");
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
        return sortedFiles[0].link;
      }
    }
  } catch (err) {
    console.warn("Pexels Video fetch failed");
  }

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
  // Primary: Pixabay
  if (PIXABAY_KEY) {
    try {
      const res = await fetch(
        `https://pixabay.com/api/videos/?key=${PIXABAY_KEY}&q=${encodeURIComponent(query)}&video_type=film`
      );
      if (res.ok) {
        const data = await res.json();
        if (data.hits?.length) {
          // Try to find a portrait-like video or just take the first one
          const videos = data.hits[0].videos;
          return videos.large?.url || videos.medium?.url || videos.small?.url;
        }
      }
    } catch (err) {
      console.warn("Pixabay Short Video fetch failed");
    }
  }

  // Fallback: Pexels (better for portrait orientation)
  try {
    const res = await fetch(
      `https://api.pexels.com/v1/videos/search?query=${encodeURIComponent(query)}&orientation=portrait&per_page=1`,
      { headers: { Authorization: PEXELS_KEY } }
    );
    if (res.ok) {
      const data = await res.json();
      if (data.videos?.length && data.videos[0].video_files?.length) {
        const sortedFiles = data.videos[0].video_files.sort((a: any, b: any) => b.width - a.width);
        return sortedFiles[0].link;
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
 * 
 * HOW:
 * Pexels -> Pixabay -> Picsum (rastgele) sırasıyla fallback mekanizması işletir.
 */
export async function getImage(query: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1`,
      { headers: { Authorization: PEXELS_KEY } }
    );
    if (res.ok) {
      const data = await res.json();
      if (data.photos?.length) {
        return data.photos[0].src.large;
      }
    } else {
      console.warn(`Pexels API warning: ${res.status}`);
    }
  } catch (err) {
    console.warn("Pexels Image fetch failed, falling back...");
  }

  // fallback to Pixabay
  if (PIXABAY_KEY) {
    try {
      const res = await fetch(
        `https://pixabay.com/api/?key=${PIXABAY_KEY}&q=${encodeURIComponent(query)}&image_type=photo`
      );
      if (res.ok) {
        const data = await res.json();
        if (data.hits?.length) {
          return data.hits[0].largeImageURL;
        }
      } else {
        console.warn(`Pixabay API warning: ${res.status}`);
      }
    } catch (err) {
      console.warn("Pixabay Image fetch failed, falling back...");
    }
  }

  // Fallback to Picsum
  return `https://picsum.photos/seed/${encodeURIComponent(query)}/800/600`;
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

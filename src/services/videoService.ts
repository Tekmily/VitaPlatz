/**
 * Video & Image Service for fetching sports-related media from Pexels and Pixabay.
 */

const PEXELS_KEY = (import.meta as any).env.VITE_PEXELS_API_KEY || "vm17B5v2LvF9Q5n24LolqhbLx8nAOzpZoMeDesqcwgNGOn48YqwknBwN";
const PIXABAY_KEY = (import.meta as any).env.VITE_PIXABAY_API_KEY || ""; // Use env if available, otherwise empty

// =======================
// 🎬 VIDEO (NORMAL)
// =======================
export async function getVideo(query: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.pexels.com/v1/videos/search?query=${encodeURIComponent(query)}&per_page=1`,
      { headers: { Authorization: PEXELS_KEY } }
    );
    const data = await res.json();

    if (data.videos?.length) {
      return data.videos[0].video_files[0].link;
    }
  } catch (err) {
    console.error("Pexels Video Error:", err);
  }

  // fallback to Pixabay
  if (PIXABAY_KEY) {
    try {
      const res = await fetch(
        `https://pixabay.com/api/videos/?key=${PIXABAY_KEY}&q=${encodeURIComponent(query)}`
      );
      const data = await res.json();

      if (data.hits?.length) {
        return data.hits[0].videos.medium.url;
      }
    } catch (err) {
      console.error("Pixabay Video Error:", err);
    }
  }

  return null;
}

// =======================
// 📱 SHORT VIDEO (REELS)
// =======================
export async function getShortVideo(query: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.pexels.com/v1/videos/search?query=${encodeURIComponent(query)}&orientation=portrait&per_page=1`,
      { headers: { Authorization: PEXELS_KEY } }
    );
    const data = await res.json();

    if (data.videos?.length) {
      return data.videos[0].video_files[0].link;
    }
  } catch (err) {
    console.error("Pexels Short Video Error:", err);
  }

  // fallback to normal video
  return await getVideo(query);
}

// =======================
// 🖼️ FOTOĞRAF
// =======================
export async function getImage(query: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1`,
      { headers: { Authorization: PEXELS_KEY } }
    );
    const data = await res.json();

    if (data.photos?.length) {
      return data.photos[0].src.large;
    }
  } catch (err) {
    console.error("Pexels Image Error:", err);
  }

  // fallback to Pixabay
  if (PIXABAY_KEY) {
    try {
      const res = await fetch(
        `https://pixabay.com/api/?key=${PIXABAY_KEY}&q=${encodeURIComponent(query)}&image_type=photo`
      );
      const data = await res.json();

      if (data.hits?.length) {
        return data.hits[0].largeImageURL;
      }
    } catch (err) {
      console.error("Pixabay Image Error:", err);
    }
  }

  return null;
}

/**
 * Smart video fetcher (Legacy support for components using getVideoSmart)
 */
export async function getVideoSmart(query = "stadium"): Promise<string | null> {
  return await getVideo(query);
}

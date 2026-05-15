import { Court, User } from '@/types';
import { GoogleGenAI } from '@google/genai';

// Simple in-memory cache to reduce API calls
const cache = new Map<string, { result: string[], timestamp: number }>();
const CACHE_TTL = 1000 * 60 * 15; // 15 minutes cache

// Keep track of the last call time to implement a manual throttle
let lastCallTime = 0;
const MIN_INTERVAL = 5000; // 5 seconds minimum between AI calls

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

/**
 * Local heuristic-based prioritization to use as a fallback 
 * or when AI quota is hit.
 */
function localHeuristicPrioritization(courts: Court[], user: User | null, userLocation: [number, number] | null): Court[] {
    return [...courts].sort((a, b) => {
        // 1. Sport preference match (if user has sportRole or preference)
        if (user && user.sportRole) {
            const aMatch = a.sport === user.sportRole ? 1 : 0;
            const bMatch = b.sport === user.sportRole ? 1 : 0;
            if (aMatch !== bMatch) return bMatch - aMatch;
        }

        // 2. Rating
        if (a.rating !== b.rating) return (b.rating || 0) - (a.rating || 0);

        // 3. Proximity (if location is available)
        if (userLocation) {
            const distA = Math.sqrt(Math.pow(a.lat - userLocation[0], 2) + Math.pow(a.lng - userLocation[1], 2));
            const distB = Math.sqrt(Math.pow(b.lat - userLocation[0], 2) + Math.pow(b.lng - userLocation[1], 2));
            return distA - distB;
        }

        return 0;
    });
}

export async function prioritizeCourts(courts: Court[], user: User | null, userLocation: [number, number] | null): Promise<Court[]> {
    if (!courts.length) return courts;
    
    // 1. Generate a cache key based on inputs
    const cacheKey = JSON.stringify({
        courtIds: courts.map(c => c.id).sort(),
        userSport: user?.sportRole,
        location: userLocation ? [Math.round(userLocation[0] * 100) / 100, Math.round(userLocation[1] * 100) / 100] : null // Rounded location to improve cache hits
    });

    // Check cache
    const cached = cache ? cache.get(cacheKey) : undefined;
    if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
        return cached.result.map(id => courts.find(c => c.id === id)).filter(Boolean) as Court[];
    }

    // 2. Throttle and Quota check
    const now = Date.now();
    if (now - lastCallTime < MIN_INTERVAL || !process.env.GEMINI_API_KEY) {
        return localHeuristicPrioritization(courts, user, userLocation);
    }

    lastCallTime = now;

    // Create a simplified representation
    const courtDescriptions = courts.map(c => ({
        id: c.id,
        name: c.name,
        sport: c.sport,
        location: c.location,
        rating: c.rating,
        price: c.price
    }));

    try {
        const prompt = `
            Task: Prioritize sports courts based on user preferences and location.
            User: ${JSON.stringify({ sportRole: user?.sportRole, city: user?.location })}
            User Location: ${JSON.stringify(userLocation)}
            Available Courts: ${JSON.stringify(courtDescriptions)}
            Instructions:
            1. Return ONLY a valid JSON string containing an array of court IDs in the prioritized order.
            2. Do NOT include any markdown formatting, backticks, or other text.
            3. Consider sport preferences, location proximity, and rating.
        `;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.0-flash', // Using 2.0 flash for better performance
            contents: prompt,
        });
        
        const text = response.text;
        
        if (!text) throw new Error('No response text');
        
        // Clean text in case Gemini adds markdown/backticks
        const cleanJson = text.replace(/```json|```/g, '').trim();
        const prioritizedIds = JSON.parse(cleanJson) as string[];
        
        // Update cache
        cache.set(cacheKey, { result: prioritizedIds, timestamp: Date.now() });

        // Reorder
        return prioritizedIds.map(id => courts.find(c => c.id === id)).filter(Boolean) as Court[];
    } catch (error: any) {
        const errorString = JSON.stringify(error) + (error?.message || '');
        
        // Specifically handle quota exceeded
        if (errorString.includes('429') || errorString.includes('RESOURCE_EXHAUSTED') || error?.status === 429) {
            console.warn('AI Demand/Quota exceeded. Using local heuristic fallback for prioritization.');
        } else {
            console.error('AI prioritization error:', error);
        }

        return localHeuristicPrioritization(courts, user, userLocation);
    }
}

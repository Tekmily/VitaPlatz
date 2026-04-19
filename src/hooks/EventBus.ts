/**
 * PURPOSE:
 * Frontend Event Bus (Simulated Kafka / Event-Driven Backbone)
 * 
 * WHY:
 * ARCHITECTURE.md dosyasında belirtilen "Event-Driven + Engine-Based Hybrid System" mimarisine
 * uygun olarak frontend'i hazırlamak içindir. Hiçbir bileşen birbirini direkt tetiklememeli.
 * "User Action -> Event -> EventBus -> Engine Reacts" döngüsü kurulmalıdır.
 * 
 * HOW:
 * Gerçek bir production ortamında bu event'ler API Gateway üzerinden Kafka'ya düşecektir.
 * Şu anki preview/sandbox sınırları içerisinde, frontend içi state ve tepkimeler bu lokal PubSub
 * üzerinden dağıtılarak mimari sınırlar ve engine izolasyonu garantilenmiştir.
 */

type EventCallback = (payload: any) => void;

class EventBus {
  private listeners: Record<string, EventCallback[]> = {};

  publish(event: string, payload?: any) {
    if (!this.listeners[event]) return;
    this.listeners[event].forEach(callback => callback(payload));
    console.log(`[EventBus ⚡] Emitted: ${event}`, payload || '');
  }

  subscribe(event: string, callback: EventCallback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
    return () => this.unsubscribe(event, callback);
  }

  unsubscribe(event: string, callback: EventCallback) {
    if (!this.listeners[event]) return;
    this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
  }
}

export const eventBus = new EventBus();

// --- Event Tipleri (Sözlük) --- //
export const SYSTEM_EVENTS = {
    // Feed & Media Intercations
    POST_LIKED: 'POST_LIKED',
    REELS_WATCHED: 'REELS_WATCHED',
    REELS_SCROLLED: 'REELS_SCROLLED',
    
    // Booking
    SLOT_SELECTED: 'SLOT_SELECTED',
    BOOKING_COMPLETED: 'BOOKING_COMPLETED',
    
    // Geo Updates
    LOCATION_UPDATED: 'LOCATION_UPDATED'
} as const;

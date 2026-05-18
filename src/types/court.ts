import { SportBranch } from './enums';

export interface Court {
  id: string;
  name: string;
  location: string;
  lat: number;
  lng: number;
  price: number;
  currency: string;
  rating: number;
  image: string;
  occupancy: number;
  sport: SportBranch;
  description: string;
  maxPlayers: number;
  slotDuration?: number;
  pricePerPosition?: number;
  isFullyBookedToday?: boolean;
  positions: {
    [key: string]: {
      available: boolean;
      priceModifier?: number;
      userId?: string;
      id?: string;
      name?: string;
      role?: string;
    };
  };
}

export interface Booking {
  id: string;
  courtId: string;
  userId: string;
  bookedByUserId?: string;
  date: string;
  time: string;
  position: string;
  status: 'confirmed' | 'cancelled' | 'suspended' | 'pending';
  price: number;
  bookingCode: string;
  createdAt: string;
}

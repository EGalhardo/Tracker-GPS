export type UserRole = 'ADMIN' | 'OWNER' | 'TRACKER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Vehicle {
  id: string;
  plate: string;
  model: string;
  ownerId: string;
  status: 'active' | 'stopped' | 'offline';
  lastLocation?: {
    lat: number;
    lng: number;
    updatedAt: string;
    speed: number;
  };
}

export interface TrackingPoint {
  lat: number;
  lng: number;
  timestamp: string;
  speed: number;
  accuracy: number;
}

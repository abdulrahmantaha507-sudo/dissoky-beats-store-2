export interface Beat {
  id: string;
  title: string;
  bpm: number;
  key: string;
  tags: string[];
  price: number;
  audioUrl: string;
  coverUrl: string;
  createdAt: number;
  genre: string;
  mood: string;
  description?: string;
}

export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  role: 'admin' | 'user';
  purchasedBeats: string[]; // IDs of beats
  createdAt: number;
}

export interface Order {
  id: string;
  userId: string;
  beatIds: string[];
  totalPrice: number;
  status: 'pending' | 'completed' | 'failed';
  createdAt: number;
  paypalOrderId?: string;
}

export interface EmailLead {
  id: string;
  email: string;
  createdAt: number;
}

export interface CartItem {
  beat: Beat;
  license: 'basic' | 'premium' | 'unlimited';
}

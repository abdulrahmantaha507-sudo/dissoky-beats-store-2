import { Beat } from "./types";

export const FEATURED_BEATS: Beat[] = [
  {
    id: "1",
    title: "ANALOG EMPEROR",
    bpm: 140,
    key: "C Minor",
    tags: ["Analog", "Dark", "Trap"],
    price: 29.99,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    coverUrl: "https://picsum.photos/seed/analog/400/400",
    createdAt: Date.now(),
    genre: "Trap",
    mood: "Dark",
  },
  {
    id: "2",
    title: "GHOST IN THE MACHINE",
    bpm: 128,
    key: "A Minor",
    tags: ["Experimental", "Industrial", "Dark"],
    price: 34.99,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    coverUrl: "https://picsum.photos/seed/ghost/400/400",
    createdAt: Date.now(),
    genre: "Experimental",
    mood: "Aggressive",
  },
  {
    id: "3",
    title: "NEON NIGHTS",
    bpm: 95,
    key: "F# Minor",
    tags: ["Synthwave", "Atmospheric", "Chill"],
    price: 24.99,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    coverUrl: "https://picsum.photos/seed/neon/400/400",
    createdAt: Date.now(),
    genre: "Hip Hop",
    mood: "Chill",
  },
];

export const LICENSES = {
  basic: {
    name: "Basic License",
    price: 29.99,
    features: ["MP3 File", "2,000 Streams", "Non-Profit Use Only"],
  },
  premium: {
    name: "Premium License",
    price: 99.99,
    features: ["MP3 + WAV Files", "10,000 Streams", "Commercial Use"],
  },
  unlimited: {
    name: "Unlimited License",
    price: 199.99,
    features: ["All Files (Stems)", "Unlimited Streams", "Full Ownership"],
  },
};

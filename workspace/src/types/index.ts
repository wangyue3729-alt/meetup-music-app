export interface Song {
  id: string;
  name: string;
  artist: string;
  requestedBy: string;
  likes: number;
  status: 'playing' | 'waiting' | 'played';
  createdAt: number;
}

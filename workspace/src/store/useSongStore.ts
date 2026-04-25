import { create } from 'zustand';
import { io } from 'socket.io-client';
import { toast } from 'react-hot-toast';
import { Song } from '../types';

// 根据当前域名自动推断后端地址
// 开发环境下假设后端跑在 3001 端口，生产环境默认和当前域名的根路径相同
const SOCKET_URL = import.meta.env.DEV 
  ? `http://${window.location.hostname}:3001`
  : window.location.origin;

export const socket = io(SOCKET_URL);

interface SongState {
  songs: Song[];
  isConnected: boolean;
  isHost: boolean;
  setHost: (status: boolean) => void;
  addSong: (song: Omit<Song, 'id' | 'likes' | 'status' | 'createdAt'>) => void;
  likeSong: (id: string) => void;
  markAsPlayed: (id: string) => void;
  deleteSong: (id: string) => void;
  setPlaying: (id: string) => void;
}

export const useSongStore = create<SongState>()((set) => {
  // 监听连接状态
  socket.on('connect', () => {
    set({ isConnected: true });
  });

  socket.on('disconnect', () => {
    set({ isConnected: false });
  });

  // 监听初始状态
  socket.on('initialState', (data: { songs: Song[] }) => {
    set({ songs: data.songs });
  });

  // 监听状态更新
  socket.on('stateUpdate', (data: { songs: Song[] }) => {
    set({ songs: data.songs });
  });

  // 监听通知事件
  socket.on('notification', (data: { type: string, message: string }) => {
    if (data.type === 'success') {
      toast.success(data.message, { icon: '🎵' });
    } else if (data.type === 'info') {
      toast(data.message, { icon: '▶️' });
    } else {
      toast(data.message);
    }
  });

  return {
    songs: [],
    isConnected: false,
    isHost: false,
    
    setHost: (status: boolean) => set({ isHost: status }),
    
    // 以下操作全部改为发送 WebSocket 事件，不直接修改本地状态
    addSong: (songData) => {
      socket.emit('addSong', songData);
    },
    likeSong: (id) => {
      socket.emit('likeSong', id);
    },
    markAsPlayed: (id) => {
      socket.emit('markAsPlayed', id);
    },
    deleteSong: (id) => {
      socket.emit('deleteSong', id);
    },
    setPlaying: (id) => {
      socket.emit('setPlaying', id);
    },
  };
});

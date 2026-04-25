import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());

// Serve static files from the React app
app.use(express.static(path.join(__dirname, '../dist')));

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // 在生产环境中应该限制为你的前端域名
    methods: ['GET', 'POST']
  }
});

// 类型定义（与前端保持一致）
interface Song {
  id: string;
  name: string;
  artist: string;
  requestedBy: string;
  likes: number;
  status: 'playing' | 'waiting' | 'played';
  createdAt: number;
}

// 内存中保存的歌曲列表数据
let songs: Song[] = [
  {
    id: '1',
    name: 'Neon Nights',
    artist: 'Synthwave City',
    requestedBy: 'Host',
    likes: 5,
    status: 'playing',
    createdAt: Date.now() - 100000,
  },
  {
    id: '2',
    name: 'Cyberpunk Drive',
    artist: 'Retro Future',
    requestedBy: 'Alice',
    likes: 12,
    status: 'waiting',
    createdAt: Date.now() - 50000,
  },
  {
    id: '3',
    name: 'Midnight Run',
    artist: 'The Midnight',
    requestedBy: 'Bob',
    likes: 3,
    status: 'waiting',
    createdAt: Date.now(),
  }
];

// Socket.io 事件处理
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // 当新用户连接时，发送当前状态
  socket.emit('initialState', { songs });

  // 处理点歌事件
  socket.on('addSong', (data: Omit<Song, 'id' | 'likes' | 'status' | 'createdAt'>) => {
    const newSong: Song = {
      ...data,
      id: Math.random().toString(36).substring(2, 9),
      likes: 0,
      status: 'waiting',
      createdAt: Date.now(),
    };
    songs.push(newSong);
    // 广播更新给所有连接的客户端
    io.emit('stateUpdate', { songs });
    // 发送通知
    io.emit('notification', { type: 'success', message: `新歌加入: ${newSong.name}` });
  });

  // 处理点赞事件
  socket.on('likeSong', (id: string) => {
    songs = songs.map((song) =>
      song.id === id ? { ...song, likes: song.likes + 1 } : song
    );
    io.emit('stateUpdate', { songs });
  });

  // 处理设为正在播放事件 (通常只有房主能调用，这里简化为所有人可用)
  socket.on('setPlaying', (id: string) => {
    let playedSongName = '';
    songs = songs.map((song) => {
      if (song.status === 'playing') {
        return { ...song, status: 'played' };
      }
      if (song.id === id) {
        playedSongName = song.name;
        return { ...song, status: 'playing' };
      }
      return song;
    });
    io.emit('stateUpdate', { songs });
    if (playedSongName) {
      io.emit('notification', { type: 'info', message: `正在播放: ${playedSongName}` });
    }
  });

  // 标记为已播放
  socket.on('markAsPlayed', (id: string) => {
    songs = songs.map((song) =>
      song.id === id ? { ...song, status: 'played' } : song
    );
    io.emit('stateUpdate', { songs });
  });

  // 处理删除事件 (可选，管理员权限)
  socket.on('deleteSong', (id: string) => {
    songs = songs.filter((song) => song.id !== id);
    io.emit('stateUpdate', { songs });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// 任何其他路由都返回 React 静态文件
app.get(/(.*)/, (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

import { useSongStore } from '../store/useSongStore';
import { Heart, Music, Play, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SongList() {
  const songs = useSongStore((state) => state.songs);
  const isHost = useSongStore((state) => state.isHost);
  const likeSong = useSongStore((state) => state.likeSong);
  const setPlaying = useSongStore((state) => state.setPlaying);
  const markAsPlayed = useSongStore((state) => state.markAsPlayed);

  // 只展示等待中和已播放的歌曲，或者把所有的都按状态排序
  const waitingSongs = songs
    .filter((song) => song.status === 'waiting')
    .sort((a, b) => b.likes - a.likes || a.createdAt - b.createdAt);

  const playedSongs = songs
    .filter((song) => song.status === 'played')
    .sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div className="px-6 pb-32">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-white tracking-wide">
          待播放 <span className="text-neon-pink ml-2">{waitingSongs.length}</span>
        </h3>
      </div>

      <div className="flex flex-col gap-3">
        <AnimatePresence>
          {waitingSongs.map((song, idx) => (
            <motion.div
              key={song.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: idx * 0.05 }}
              className="glass-card p-4 flex items-center gap-4 group"
            >
              <div className="w-10 h-10 rounded-xl bg-zinc-800/50 flex items-center justify-center border border-white/5 shrink-0 relative overflow-hidden">
                <span className="text-xs font-mono text-zinc-500 group-hover:opacity-0 transition-opacity">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <Music className="w-4 h-4 text-neon-blue absolute opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="text-base font-semibold text-zinc-100 truncate">{song.name}</h4>
                <p className="text-xs text-zinc-400 truncate">{song.artist} • {song.requestedBy} 点歌</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => likeSong(song.id)}
                  className="flex flex-col items-center justify-center gap-1 w-12 h-12 rounded-xl bg-dark border border-white/5 hover:border-neon-pink/50 hover:bg-neon-pink/10 transition-colors active:scale-95"
                >
                  <Heart className="w-4 h-4 text-neon-pink" />
                  <span className="text-xs font-mono text-zinc-300">{song.likes}</span>
                </button>
                
                {isHost && (
                  <button 
                    onClick={() => setPlaying(song.id)}
                    className="w-10 h-10 rounded-xl bg-dark border border-white/5 hover:border-neon-blue/50 hover:bg-neon-blue/10 flex items-center justify-center transition-colors active:scale-95"
                    title="设为正在播放"
                  >
                    <Play className="w-4 h-4 text-neon-blue ml-0.5" />
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {waitingSongs.length === 0 && (
          <div className="py-12 text-center border border-dashed border-zinc-700 rounded-2xl">
            <p className="text-zinc-500">播放列表空空如也，赶紧点歌吧！</p>
          </div>
        )}
      </div>

      {playedSongs.length > 0 && (
        <div className="mt-10">
          <h3 className="text-sm font-semibold text-zinc-500 mb-4 uppercase tracking-wider">历史记录</h3>
          <div className="flex flex-col gap-2">
            {playedSongs.map((song) => (
              <div key={song.id} className="p-3 rounded-xl bg-dark/40 border border-white/5 flex items-center gap-3 opacity-60">
                <CheckCircle className="w-4 h-4 text-zinc-500 shrink-0" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm text-zinc-400 line-through truncate">{song.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

import { useSongStore } from '../store/useSongStore';
import { Disc3, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NowPlaying() {
  const songs = useSongStore((state) => state.songs);
  const playingSong = songs.find((song) => song.status === 'playing');

  if (!playingSong) {
    return (
      <div className="mx-6 my-6 p-6 glass-card text-center border-white/5">
        <Disc3 className="w-12 h-12 mx-auto text-zinc-600 mb-3" />
        <h2 className="text-zinc-400 font-medium">当前暂无歌曲播放</h2>
        <p className="text-zinc-500 text-sm mt-1">快去点一首喜欢的歌吧</p>
      </div>
    );
  }

  return (
    <div className="mx-6 my-6 p-[1px] rounded-2xl bg-gradient-to-br from-neon-purple/50 to-neon-blue/50 shadow-neon-purple animate-pulse-slow">
      <div className="bg-dark-card rounded-2xl p-6 backdrop-blur-xl h-full flex items-center gap-4 relative overflow-hidden">
        
        {/* Animated wave bars background */}
        <div className="absolute inset-0 opacity-10 flex items-end justify-between px-2 pb-2 gap-1 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i} 
              className="w-full bg-gradient-to-t from-neon-blue to-neon-purple rounded-t-sm animate-wave"
              style={{ animationDelay: `${i * 0.1}s`, height: `${Math.random() * 60 + 10}%` }}
            />
          ))}
        </div>

        <div className="relative shrink-0">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-zinc-800 to-zinc-900 border-2 border-neon-purple shadow-neon-purple flex items-center justify-center relative overflow-hidden">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="w-full h-full flex items-center justify-center"
            >
              <Disc3 className="w-8 h-8 text-neon-purple" />
            </motion.div>
            <div className="absolute w-4 h-4 bg-dark rounded-full border border-zinc-700" />
          </div>
        </div>
        
        <div className="relative flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-dark bg-neon-purple rounded-full shadow-[0_0_8px_#B026FF]">
              正在播放
            </span>
          </div>
          <h2 className="text-xl font-bold text-white truncate drop-shadow-md">
            {playingSong.name}
          </h2>
          <p className="text-zinc-300 text-sm truncate mt-0.5">{playingSong.artist}</p>
          
          <div className="flex items-center gap-1.5 mt-2 text-xs text-neon-blue">
            <User className="w-3.5 h-3.5" />
            <span className="truncate">点歌人: {playingSong.requestedBy}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

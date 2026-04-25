import { useState } from 'react';
import { Plus, X, Search, User, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSongStore } from '../store/useSongStore';

export default function RequestSongModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [artist, setArtist] = useState('');
  const [requestedBy, setRequestedBy] = useState('');
  const addSong = useSongStore((state) => state.addSong);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !requestedBy.trim()) return;

    addSong({
      name: name.trim(),
      artist: artist.trim() || '未知歌手',
      requestedBy: requestedBy.trim(),
    });

    setIsOpen(false);
    setName('');
    setArtist('');
    setRequestedBy('');
  };

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 p-6 pb-8 bg-gradient-to-t from-dark via-dark/90 to-transparent pointer-events-none flex justify-center z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="pointer-events-auto flex items-center justify-center gap-2 w-full max-w-sm h-14 rounded-full bg-gradient-to-r from-neon-purple to-neon-blue text-white font-bold text-lg shadow-neon-purple hover:shadow-neon-blue transition-all active:scale-95 group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform" />
          <Plus className="w-6 h-6 relative z-10" />
          <span className="relative z-10 tracking-wider">我要点歌</span>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-lg bg-dark-card border border-white/10 rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col max-h-[90vh]"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent">
                  点首好歌
                </h2>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5 text-zinc-400" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4 overflow-y-auto pr-2">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-zinc-400 ml-1">歌曲名称 *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Music className="w-5 h-5 text-neon-purple" />
                    </div>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-dark border border-white/10 rounded-xl h-14 pl-12 pr-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-neon-purple focus:shadow-neon-purple transition-all"
                      placeholder="想听什么？"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-zinc-400 ml-1">歌手 (可选)</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Search className="w-5 h-5 text-neon-blue" />
                    </div>
                    <input
                      type="text"
                      value={artist}
                      onChange={(e) => setArtist(e.target.value)}
                      className="w-full bg-dark border border-white/10 rounded-xl h-14 pl-12 pr-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-neon-blue focus:shadow-neon-blue transition-all"
                      placeholder="谁唱的？"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-zinc-400 ml-1">你的昵称 *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className="w-5 h-5 text-neon-pink" />
                    </div>
                    <input
                      type="text"
                      required
                      value={requestedBy}
                      onChange={(e) => setRequestedBy(e.target.value)}
                      className="w-full bg-dark border border-white/10 rounded-xl h-14 pl-12 pr-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-neon-pink focus:shadow-neon-pink transition-all"
                      placeholder="怎么称呼你？"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full h-14 rounded-xl bg-gradient-to-r from-neon-purple to-neon-pink text-white font-bold text-lg shadow-neon-purple hover:shadow-neon-pink transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <Music className="w-5 h-5" />
                  确认点歌
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

import { Music, Wifi, WifiOff, Lock, Unlock } from 'lucide-react';
import { useSongStore } from '../store/useSongStore';
import { toast } from 'react-hot-toast';

export default function Header() {
  const isConnected = useSongStore((state) => state.isConnected);
  const isHost = useSongStore((state) => state.isHost);
  const setHost = useSongStore((state) => state.setHost);

  const handleHostToggle = () => {
    if (isHost) {
      setHost(false);
      toast('已退出房主模式', { icon: '🔒' });
    } else {
      const pwd = window.prompt('请输入房主密码 (默认: 1234):');
      if (pwd === '1234') {
        setHost(true);
        toast.success('已进入房主模式，获得切歌权限', { icon: '🔓' });
      } else if (pwd !== null) {
        toast.error('密码错误');
      }
    }
  };

  return (
    <header className="sticky top-0 z-10 pt-8 pb-4 px-6 bg-dark/80 backdrop-blur-md border-b border-white/5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent">
            Meetup Music
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-xs text-zinc-400">Live DJ & Request System</p>
            <div className="flex items-center gap-1 bg-zinc-800/50 px-1.5 py-0.5 rounded-full">
              {isConnected ? (
                <>
                  <Wifi className="w-3 h-3 text-neon-blue" />
                  <span className="text-[10px] text-neon-blue">已连接</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-3 h-3 text-red-500" />
                  <span className="text-[10px] text-red-500">连接中...</span>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button 
            onClick={handleHostToggle}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
              isHost ? 'bg-neon-pink/20 text-neon-pink' : 'bg-white/5 text-zinc-500 hover:text-zinc-300'
            }`}
            title="房主模式"
          >
            {isHost ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
          </button>
          <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center border-neon-blue/30 shadow-neon-blue">
            <Music className="w-5 h-5 text-neon-blue animate-pulse-slow" />
          </div>
        </div>
      </div>
    </header>
  );
}

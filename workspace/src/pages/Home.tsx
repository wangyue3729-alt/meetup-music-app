import Header from '../components/Header';
import NowPlaying from '../components/NowPlaying';
import SongList from '../components/SongList';
import RequestSongModal from '../components/RequestSongModal';

export default function Home() {
  return (
    <div className="min-h-screen max-w-md mx-auto relative bg-dark border-x border-white/5 shadow-2xl shadow-neon-purple/5">
      <Header />
      <main className="overflow-hidden">
        <NowPlaying />
        <SongList />
      </main>
      <RequestSongModal />
    </div>
  );
}

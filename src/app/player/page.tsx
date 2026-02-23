import { MusicPlayer } from '@/components/player/MusicPlayer';

export default function PlayerPage() {
  return (
    <div className="flex flex-col items-center min-h-screen bg-background py-12">
      <MusicPlayer />
    </div>
  );
}

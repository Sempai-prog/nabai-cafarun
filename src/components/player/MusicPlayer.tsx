'use client';

import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Card } from '@/components/ui/card';

const tracks = [
  { id: 1, title: 'Intro', duration: '1:20', url: '#' },
  { id: 2, title: 'Cafarun', duration: '3:45', url: '#' },
  { id: 3, title: 'Foyer', duration: '4:10', url: '#' },
  { id: 4, title: 'Circle', duration: '2:55', url: '#' },
  { id: 5, title: 'Outro', duration: '1:50', url: '#' },
];

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [progress, setProgress] = useState(30); // Mock progress

  const currentTrack = tracks[currentTrackIndex];

  const togglePlay = () => setIsPlaying(!isPlaying);
  const nextTrack = () => setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
  const prevTrack = () => setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto p-4 space-y-8">
      {/* Album Art Visualization */}
      <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full bg-gradient-to-tr from-primary via-secondary to-accent animate-pulse shadow-2xl flex items-center justify-center">
        <div className="absolute w-full h-full rounded-full border-4 border-white/20 animate-[spin_10s_linear_infinite]"></div>
        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-black/80 flex items-center justify-center">
            <span className="text-secondary text-2xl font-bold tracking-widest">NABAÏ</span>
        </div>
      </div>

      {/* Track Info */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-primary">{currentTrack.title}</h2>
        <p className="text-muted-foreground">CAFARUN</p>
      </div>

      {/* Controls */}
      <div className="w-full space-y-4">
        <Slider value={[progress]} max={100} step={1} className="w-full" />
        <div className="flex justify-between text-xs text-muted-foreground px-1">
            <span>1:15</span>
            <span>{currentTrack.duration}</span>
        </div>

        <div className="flex items-center justify-center gap-6">
          <Button variant="ghost" size="icon" onClick={prevTrack}>
            <SkipBack className="h-8 w-8" />
          </Button>
          <Button
            size="icon"
            className="h-16 w-16 rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg scale-110"
            onClick={togglePlay}
          >
            {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={nextTrack}>
            <SkipForward className="h-8 w-8" />
          </Button>
        </div>
      </div>

      {/* Playlist List */}
      <Card className="w-full mt-8 bg-card/50 backdrop-blur">
          <div className="p-4 space-y-2">
              {tracks.map((track, index) => (
                  <div
                    key={track.id}
                    className={`flex justify-between items-center p-2 rounded-md cursor-pointer hover:bg-primary/10 transition-colors ${index === currentTrackIndex ? 'bg-primary/20 text-primary' : ''}`}
                    onClick={() => setCurrentTrackIndex(index)}
                  >
                      <span className="text-sm font-medium">{index + 1}. {track.title}</span>
                      <span className="text-xs text-muted-foreground">{track.duration}</span>
                  </div>
              ))}
          </div>
      </Card>
    </div>
  );
}

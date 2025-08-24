"use client";

import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AudioControl() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audioElement = document.getElementById('background-audio') as HTMLAudioElement;
    if (audioElement) {
      audioRef.current = audioElement;

      const handlePlay = () => setIsPlaying(true);
      const handlePause = () => setIsPlaying(false);

      // Attempt to play on mount, this might be blocked by browser policy
      audioElement.play().then(handlePlay).catch(() => setIsPlaying(false));

      audioElement.addEventListener('play', handlePlay);
      audioElement.addEventListener('pause', handlePause);
      
      // Set initial state
      setIsPlaying(!audioElement.paused);

      return () => {
        audioElement.removeEventListener('play', handlePlay);
        audioElement.removeEventListener('pause', handlePause);
      };
    }
  }, []);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <Button
      variant="outline"
      size="icon"
      className="audio-control-button"
      onClick={toggleAudio}
      title={isPlaying ? 'Tắt âm thanh' : 'Bật âm thanh'}
    >
      {isPlaying ? <Volume2 /> : <VolumeX />}
      <span className="sr-only">Điều khiển âm thanh</span>
    </Button>
  );
}

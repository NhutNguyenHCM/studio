"use client";

import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AudioControl() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // We select the audio element this way to avoid hydration errors
    const audioElement = document.getElementById('background-audio') as HTMLAudioElement;
    if (audioElement) {
        audioRef.current = audioElement;

        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);
        
        // This is a common pattern to deal with browser autoplay policies.
        // We try to play, and if it fails, we wait for user interaction.
        const playPromise = audioElement.play();
        if (playPromise !== undefined) {
            playPromise.then(_ => {
                // Autoplay started!
                handlePlay();
            }).catch(error => {
                // Autoplay was prevented.
                // We'll let the user start it manually.
                handlePause();
            });
        }
        
        audioElement.addEventListener('play', handlePlay);
        audioElement.addEventListener('pause', handlePause);

        // Set initial state just in case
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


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

        const handleCanPlay = () => {
            const playPromise = audioElement.play();
            if (playPromise !== undefined) {
                playPromise.then(_ => {
                    setIsPlaying(true);
                }).catch(error => {
                    // Autoplay was prevented. User interaction will be needed.
                    console.log("Autoplay prevented: ", error);
                    setIsPlaying(false);
                });
            }
        };

        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);

        // If the audio is already ready, try to play it.
        if (audioElement.readyState >= 3) {
            handleCanPlay();
        } else {
            audioElement.addEventListener('canplaythrough', handleCanPlay, { once: true });
        }

        audioElement.addEventListener('play', handlePlay);
        audioElement.addEventListener('pause', handlePause);

        // Set initial state just in case
        setIsPlaying(!audioElement.paused);

        return () => {
            audioElement.removeEventListener('canplaythrough', handleCanPlay);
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

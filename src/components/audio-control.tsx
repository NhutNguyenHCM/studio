
"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trackEvent } from '@/lib/firebase';

export function AudioControl() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasInteracted = useRef(false);

  useEffect(() => {
    const audioElement = document.getElementById('background-audio') as HTMLAudioElement;
    if (audioElement) {
      audioRef.current = audioElement;
      // Set initial state based on audio element's actual state
      setIsPlaying(!audioElement.paused);
    }
  }, []);

  const tryPlayAudio = useCallback(() => {
    if (audioRef.current && !isPlaying && !hasInteracted.current) {
      hasInteracted.current = true; // Mark that interaction has happened
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(error => {
        console.log("Autoplay after interaction failed:", error);
        setIsPlaying(false);
      });
    }
  }, [isPlaying]);


  useEffect(() => {
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const audio = audioRef.current;

    audio?.addEventListener('play', handlePlay);
    audio?.addEventListener('pause', handlePause);
    
    // Add event listeners for the first user interaction
    document.addEventListener('click', tryPlayAudio, { once: true });
    document.addEventListener('touchstart', tryPlayAudio, { once: true });
    document.addEventListener('scroll', tryPlayAudio, { once: true });

    return () => {
      audio?.removeEventListener('play', handlePlay);
      audio?.removeEventListener('pause', handlePause);
      document.removeEventListener('click', tryPlayAudio);
      document.removeEventListener('touchstart', tryPlayAudio);
      document.removeEventListener('scroll', tryPlayAudio);
    };
  }, [tryPlayAudio]);


  const toggleAudio = () => {
    // Manually toggle and mark as interacted
    hasInteracted.current = true;
    if (audioRef.current) {
      const currentStatus = isPlaying ? 'off' : 'on';
      trackEvent('audio_toggle', { status: currentStatus });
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

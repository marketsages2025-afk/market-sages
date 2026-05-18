'use client';
import { useCallback, useRef, useEffect } from 'react';

export const useHoverSound = () => {
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    // We instantiate the AudioContext strictly on the client side.
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtxRef.current = new AudioContextClass();
    }
    return () => {
      // Cleanup ctx if needed
      if (audioCtxRef.current?.state === 'running') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const playSound = useCallback(() => {
    const audioCtx = audioCtxRef.current;
    if (!audioCtx) return;

    // Resume context if it was suspended (browser autoplay policies)
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    try {
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      // Create a soft, deep 'pop' or modern UI blip sound
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(300, audioCtx.currentTime); 
      oscillator.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.05);

      gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.1, audioCtx.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start(audioCtx.currentTime);
      oscillator.stop(audioCtx.currentTime + 0.1);
    } catch (e) {
      console.warn("Audio pop failed to play:", e);
    }
  }, []);

  return playSound;
};

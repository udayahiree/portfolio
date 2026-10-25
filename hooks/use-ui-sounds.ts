'use client';

import { useCallback, useRef } from 'react';
import { useSoundMuted } from '@/components/ui/sound';

/**
 * A custom hook that synthesizes subtle haptic-style UI sounds 
 * using the native Web Audio API. Zero dependencies, no network requests.
 * Hardened against mobile/Safari autoplay restrictions and audio thrashing.
 * Respects global mute state persisted in localStorage.
 */
export function useUiSounds() {
  const isMuted = useSoundMuted();
  const ctxRef = useRef<AudioContext | null>(null);
  const lastHoverTimeRef = useRef<number>(0);

  const getContext = useCallback(() => {
    if (typeof window === 'undefined' || isMuted) return null;
    
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        ctxRef.current = new AudioCtx();
      }
    }
    return ctxRef.current;
  }, [isMuted]);

  const playHover = useCallback(() => {
    if (isMuted) return;

    // Throttle hover sounds to once every 60ms to prevent audio thrashing
    const now = Date.now();
    if (now - lastHoverTimeRef.current < 60) return;
    lastHoverTimeRef.current = now;

    const ctx = getContext();
    if (!ctx) return;
    
    // Only play hover if audio context is active (avoids browser autoplay warnings on hover)
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
      return;
    }

    try {
      // Create a soft, paper-like rustle/tick using filtered noise
      const bufferSize = Math.floor(ctx.sampleRate * 0.015); // 15ms
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      
      // Highpass filter for a crisp but very subtle tick
      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = 3000; 

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.015);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      
      noise.start();
    } catch {
      // Ignore audio playback errors
    }
  }, [getContext, isMuted]);

  const playClick = useCallback(() => {
    if (isMuted) return;

    const ctx = getContext();
    if (!ctx) return;
    
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    try {
      // Layer 1: A deep, muted thud (like a wooden block or mechanical keyboard)
      const osc = ctx.createOscillator();
      const gainOsc = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.06);
      
      gainOsc.gain.setValueAtTime(0.12, ctx.currentTime);
      gainOsc.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
      
      osc.connect(gainOsc);
      gainOsc.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.06);

      // Layer 2: A crisp acoustic click/snap using bandpassed noise
      const bufferSize = Math.floor(ctx.sampleRate * 0.02); // 20ms
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1200;

      const gainNoise = ctx.createGain();
      gainNoise.gain.setValueAtTime(0.05, ctx.currentTime);
      gainNoise.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.02);

      noise.connect(filter);
      filter.connect(gainNoise);
      gainNoise.connect(ctx.destination);
      
      noise.start();
    } catch {
      // Ignore audio playback errors
    }
  }, [getContext, isMuted]);

  return { playHover, playClick, isMuted };
}

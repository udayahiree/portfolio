'use client';

import { useCallback, useRef } from 'react';

/**
 * A custom hook that synthesizes premium, haptic-style UI sounds 
 * using the native Web Audio API. Zero dependencies, no network requests.
 * Uses filtered noise and acoustic layering to avoid the "cheap 8-bit" feel.
 */
export function useUiSounds() {
  const ctxRef = useRef<AudioContext | null>(null);

  const getContext = () => {
    if (typeof window === 'undefined') return null;
    
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        ctxRef.current = new AudioCtx();
      }
    }
    return ctxRef.current;
  };

  const playHover = useCallback(() => {
    const ctx = getContext();
    if (!ctx) return;
    
    try {
      if (ctx.state === 'suspended') ctx.resume();

      // Create a soft, paper-like rustle/tick using filtered noise
      const bufferSize = ctx.sampleRate * 0.015; // 15ms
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
    } catch (e) {
      // Ignore audio playback errors
    }
  }, []);

  const playClick = useCallback(() => {
    const ctx = getContext();
    if (!ctx) return;
    
    try {
      if (ctx.state === 'suspended') ctx.resume();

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
      const bufferSize = ctx.sampleRate * 0.02; // 20ms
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
    } catch (e) {
      // Ignore audio playback errors
    }
  }, []);

  return { playHover, playClick };
}

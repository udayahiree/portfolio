'use client';

import { useCallback, useRef } from 'react';
import { getLastGlobalCueAt, useSoundMuted, useSoundVolume } from '@/components/ui/sound';

let sharedPinkBuffer: AudioBuffer | null = null;

function getPinkNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (sharedPinkBuffer && sharedPinkBuffer.sampleRate === ctx.sampleRate) {
    return sharedPinkBuffer;
  }

  // 40ms of Voss-McCartney / Paul Kellet pink noise (warmer & organic vs harsh white noise)
  const length = Math.floor(ctx.sampleRate * 0.04);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;

  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
    b6 = white * 0.115926;
  }

  sharedPinkBuffer = buffer;
  return buffer;
}

/**
 * Custom hook for tactile UI micro-interactions.
 * Uses warm pink-noise transients & damped low-mid body to match the global SoundEffects patch,
 * respects global mute + volume, and deduplicates clicks already handled by SoundEffects.
 */
export function useUiSounds() {
  const isMuted = useSoundMuted();
  const volume = useSoundVolume();
  const ctxRef = useRef<AudioContext | null>(null);
  const lastHoverTimeRef = useRef<number>(0);

  const getContext = useCallback(() => {
    if (typeof window === 'undefined' || isMuted) return null;

    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        ctxRef.current = new AudioCtx();
      }
    }
    return ctxRef.current;
  }, [isMuted]);

  const playHover = useCallback(() => {
    if (isMuted) return;

    // Throttle hover ticks to prevent audio clutter during fast pointer sweeps
    const now = Date.now();
    if (now - lastHoverTimeRef.current < 75) return;
    lastHoverTimeRef.current = now;

    const ctx = getContext();
    if (!ctx) return;

    // Only play hover if audio context is already unlocked by a user gesture
    if (ctx.state === 'suspended') {
      return;
    }

    try {
      const t = ctx.currentTime;
      const v = volume;

      // Ultra-subtle damped velvet/wood micro-tick (6ms)
      const noise = ctx.createBufferSource();
      noise.buffer = getPinkNoiseBuffer(ctx);

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(1150 + (Math.random() - 0.5) * 140, t);
      bandpass.Q.value = 1.6;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(2200, t);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.032 * v, t + 0.0015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.009);

      noise.connect(bandpass);
      bandpass.connect(lowpass);
      lowpass.connect(gain);
      gain.connect(ctx.destination);

      noise.start(t);
      noise.stop(t + 0.011);
    } catch {
      // Ignore audio playback errors
    }
  }, [getContext, isMuted, volume]);

  const playClick = useCallback(() => {
    if (isMuted) return;

    const ctx = getContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    // Prevent double-firing when global SoundEffects already played on pointerdown
    if (Date.now() - getLastGlobalCueAt() < 140) return;

    try {
      const t = ctx.currentTime;
      const v = volume;
      const pitchVar = 1 + (Math.random() - 0.5) * 0.015;

      // Layer 1: Warm low-mid tactile body (keycap/ceramic thock)
      const osc = ctx.createOscillator();
      const bodyFilter = ctx.createBiquadFilter();
      const bodyGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(210 * pitchVar, t);
      osc.frequency.exponentialRampToValueAtTime(75 * pitchVar, t + 0.024);

      bodyFilter.type = 'lowpass';
      bodyFilter.frequency.setValueAtTime(900, t);

      bodyGain.gain.setValueAtTime(0.0001, t);
      bodyGain.gain.linearRampToValueAtTime(0.22 * v, t + 0.001);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);

      osc.connect(bodyFilter);
      bodyFilter.connect(bodyGain);
      bodyGain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.028);

      // Layer 2: Crisp 8ms pink-noise damped transient
      const noise = ctx.createBufferSource();
      noise.buffer = getPinkNoiseBuffer(ctx);

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1650 * pitchVar, t);
      filter.Q.value = 1.8;

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.12 * v, t);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.009);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);

      noise.start(t);
      noise.stop(t + 0.011);
    } catch {
      // Ignore audio playback errors
    }
  }, [getContext, isMuted, volume]);

  return { playHover, playClick, isMuted };
}

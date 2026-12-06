'use client'

import type { SoundPatch } from '@web-kits/audio'
import { SoundProvider, usePatch } from '@web-kits/audio/react'
import { useEffect, useId, useRef, useSyncExternalStore } from 'react'

import { cn } from '@/lib/utils'

const STORAGE_KEY = 'kobra-sound-muted'
const VOLUME_KEY = 'kobra-sound-volume'
const DEFAULT_VOLUME = 0.45

let lastGlobalCueAt = 0

export function getLastGlobalCueAt() {
  return lastGlobalCueAt
}

const PATCH = {
  name: 'kobra-ui',
  sounds: {
    tap: {
      layers: [
        {
          source: { type: 'sine', frequency: { start: 210, end: 75 } },
          filter: { type: 'lowpass', frequency: 900 },
          envelope: { attack: 0.001, decay: 0.024 },
          gain: 0.22,
        },
        {
          source: { type: 'noise', color: 'pink' },
          filter: { type: 'bandpass', frequency: 1650, resonance: 1.8 },
          envelope: { attack: 0, decay: 0.008 },
          gain: 0.12,
        },
      ],
    },
    select: {
      layers: [
        {
          source: { type: 'sine', frequency: { start: 520, end: 340 } },
          filter: {
            type: 'lowpass',
            frequency: 1400,
            envelope: { attack: 0, peak: 2400, decay: 0.018 },
          },
          envelope: { attack: 0.001, decay: 0.028 },
          gain: 0.16,
        },
        {
          source: { type: 'noise', color: 'pink' },
          filter: { type: 'bandpass', frequency: 2100, resonance: 2.2 },
          envelope: { attack: 0, decay: 0.006 },
          gain: 0.07,
        },
      ],
    },
    toggleOn: {
      layers: [
        {
          source: { type: 'sine', frequency: { start: 380, end: 580 } },
          filter: { type: 'lowpass', frequency: 1800 },
          envelope: { attack: 0.001, decay: 0.042 },
          gain: 0.16,
        },
        {
          source: { type: 'noise', color: 'pink' },
          filter: { type: 'bandpass', frequency: 2200, resonance: 2 },
          envelope: { attack: 0, decay: 0.007 },
          gain: 0.08,
        },
        {
          source: { type: 'wavetable', harmonics: [1, 0.35, 0.12], frequency: 784 },
          envelope: { attack: 0.002, decay: 0.055 },
          delay: 0.018,
          gain: 0.07,
        },
      ],
    },
    toggleOff: {
      layers: [
        {
          source: { type: 'sine', frequency: { start: 460, end: 260 } },
          filter: { type: 'lowpass', frequency: 1400 },
          envelope: { attack: 0.001, decay: 0.038 },
          gain: 0.15,
        },
        {
          source: { type: 'noise', color: 'brown' },
          filter: { type: 'bandpass', frequency: 1300, resonance: 1.5 },
          envelope: { attack: 0, decay: 0.007 },
          gain: 0.07,
        },
      ],
    },
    open: {
      layers: [
        {
          source: { type: 'noise', color: 'pink' },
          filter: {
            type: 'bandpass',
            frequency: 420,
            resonance: 1.2,
            envelope: { attack: 0.01, peak: 1450, decay: 0.09 },
          },
          envelope: { attack: 0.008, decay: 0.095 },
          gain: 0.12,
        },
        {
          source: {
            type: 'wavetable',
            harmonics: [1, 0.25, 0.08],
            frequency: { start: 330, end: 495 },
          },
          filter: { type: 'lowpass', frequency: 1600 },
          envelope: { attack: 0.006, decay: 0.085 },
          gain: 0.09,
        },
      ],
      effects: [{ type: 'reverb', decay: 0.28, damping: 0.75, roomSize: 0.4, mix: 0.16 }],
    },
    close: {
      layers: [
        {
          source: { type: 'noise', color: 'pink' },
          filter: {
            type: 'bandpass',
            frequency: 950,
            resonance: 1.2,
            envelope: { attack: 0, peak: 1100, decay: 0.075 },
          },
          envelope: { attack: 0.004, decay: 0.08 },
          gain: 0.1,
        },
        {
          source: { type: 'sine', frequency: { start: 440, end: 260 } },
          filter: { type: 'lowpass', frequency: 1200 },
          envelope: { attack: 0.003, decay: 0.07 },
          gain: 0.09,
        },
      ],
      effects: [{ type: 'reverb', decay: 0.22, damping: 0.8, roomSize: 0.35, mix: 0.12 }],
    },
    tick: {
      source: { type: 'noise', color: 'pink' },
      filter: { type: 'bandpass', frequency: 2400, resonance: 3.2 },
      envelope: { attack: 0, decay: 0.008 },
      gain: 0.1,
    },
    sliderTick: {
      layers: [
        {
          source: { type: 'noise', color: 'pink' },
          filter: { type: 'bandpass', frequency: 2600, resonance: 3.5 },
          envelope: { attack: 0, decay: 0.009 },
          gain: 0.11,
        },
        {
          source: { type: 'sine', frequency: { start: 580, end: 420 } },
          envelope: { attack: 0, decay: 0.009 },
          gain: 0.06,
        },
      ],
    },
    destructive: {
      layers: [
        {
          source: { type: 'sine', frequency: { start: 210, end: 95 } },
          filter: { type: 'lowpass', frequency: 800 },
          envelope: { attack: 0.002, decay: 0.09 },
          gain: 0.2,
        },
        {
          source: { type: 'noise', color: 'brown' },
          filter: { type: 'bandpass', frequency: 520, resonance: 1.2 },
          envelope: { attack: 0, decay: 0.035 },
          gain: 0.08,
        },
      ],
    },
    key: {
      layers: [
        {
          source: { type: 'sine', frequency: { start: 340, end: 140 } },
          envelope: { attack: 0, decay: 0.018 },
          gain: 0.14,
        },
        {
          source: { type: 'noise', color: 'pink' },
          filter: { type: 'bandpass', frequency: 2200, resonance: 1.8 },
          envelope: { attack: 0, decay: 0.007 },
          gain: 0.06,
        },
      ],
    },
    success: {
      layers: [
        {
          source: { type: 'wavetable', harmonics: [1, 0.28, 0.08, 0.02], frequency: 523.25 },
          filter: {
            type: 'lowpass',
            frequency: 2200,
            envelope: { attack: 0, peak: 3400, decay: 0.06 },
          },
          envelope: { attack: 0.004, decay: 0.16 },
          gain: 0.15,
        },
        {
          source: { type: 'wavetable', harmonics: [1, 0.28, 0.08, 0.02], frequency: 783.99 },
          filter: {
            type: 'lowpass',
            frequency: 2400,
            envelope: { attack: 0, peak: 3800, decay: 0.08 },
          },
          envelope: { attack: 0.004, decay: 0.22 },
          gain: 0.14,
          delay: 0.07,
        },
      ],
      effects: [{ type: 'reverb', decay: 0.38, damping: 0.72, roomSize: 0.5, mix: 0.18 }],
    },
    error: {
      layers: [
        {
          source: { type: 'wavetable', harmonics: [1, 0.35, 0.1], frequency: 246.94 },
          filter: { type: 'lowpass', frequency: 900 },
          envelope: { attack: 0.003, decay: 0.1 },
          gain: 0.17,
        },
        {
          source: { type: 'wavetable', harmonics: [1, 0.35, 0.1], frequency: 196.0 },
          filter: { type: 'lowpass', frequency: 750 },
          envelope: { attack: 0.003, decay: 0.15 },
          gain: 0.16,
          delay: 0.085,
        },
      ],
    },
    warning: {
      layers: [
        {
          source: { type: 'wavetable', harmonics: [1, 0.25, 0.06], frequency: 440 },
          filter: { type: 'lowpass', frequency: 1600 },
          envelope: { attack: 0.004, decay: 0.11 },
          gain: 0.13,
        },
        {
          source: { type: 'wavetable', harmonics: [1, 0.25, 0.06], frequency: 440 },
          filter: { type: 'lowpass', frequency: 1600 },
          envelope: { attack: 0.004, decay: 0.14 },
          gain: 0.11,
          delay: 0.09,
        },
      ],
    },
    copy: {
      layers: [
        {
          source: { type: 'sine', frequency: { start: 880, end: 660 } },
          envelope: { attack: 0, decay: 0.014 },
          gain: 0.11,
        },
        {
          source: { type: 'wavetable', harmonics: [1, 0.2], frequency: 1046.5 },
          filter: { type: 'lowpass', frequency: 2400 },
          envelope: { attack: 0.002, decay: 0.045 },
          delay: 0.038,
          gain: 0.1,
        },
      ],
    },
    notification: {
      layers: [
        {
          source: { type: 'wavetable', harmonics: [1, 0.3, 0.1, 0.03], frequency: 523.25 },
          filter: { type: 'lowpass', frequency: 1900 },
          envelope: { attack: 0.008, decay: 0.26, sustain: 0.02, release: 0.1 },
          gain: 0.12,
        },
        {
          source: { type: 'wavetable', harmonics: [1, 0.25, 0.08], frequency: 659.25 },
          filter: { type: 'lowpass', frequency: 2100 },
          envelope: { attack: 0.008, decay: 0.24, sustain: 0.02, release: 0.1 },
          delay: 0.1,
          gain: 0.1,
        },
      ],
      effects: [{ type: 'reverb', decay: 0.45, damping: 0.75, roomSize: 0.55, mix: 0.2 }],
    },
    swoosh: {
      layers: [
        {
          source: { type: 'noise', color: 'pink' },
          filter: {
            type: 'bandpass',
            frequency: 380,
            resonance: 1.4,
            envelope: { attack: 0.02, peak: 1600, decay: 0.12 },
          },
          envelope: { attack: 0.012, decay: 0.14 },
          gain: 0.13,
        },
        {
          source: {
            type: 'wavetable',
            harmonics: [1, 0.2],
            frequency: { start: 392, end: 523.25 },
          },
          filter: { type: 'lowpass', frequency: 1500 },
          envelope: { attack: 0.01, decay: 0.12 },
          gain: 0.08,
        },
      ],
      effects: [{ type: 'reverb', decay: 0.35, damping: 0.75, roomSize: 0.45, mix: 0.18 }],
    },
    chirp: {
      layers: [
        {
          source: { type: 'noise', color: 'pink' },
          filter: { type: 'bandpass', frequency: 1500, resonance: 1.6 },
          envelope: { attack: 0, decay: 0.016 },
          gain: 0.09,
        },
        {
          source: { type: 'sine', frequency: { start: 680, end: 480 } },
          envelope: { attack: 0, decay: 0.02 },
          gain: 0.07,
        },
      ],
    },
    command: {
      layers: [
        {
          source: {
            type: 'wavetable',
            harmonics: [1, 0.25, 0.05],
            frequency: { start: 698.46, end: 587.33 },
          },
          filter: { type: 'lowpass', frequency: 2000 },
          envelope: { attack: 0.001, decay: 0.05 },
          gain: 0.13,
        },
        {
          source: { type: 'noise', color: 'pink' },
          filter: { type: 'bandpass', frequency: 2000, resonance: 2 },
          envelope: { attack: 0, decay: 0.007 },
          gain: 0.05,
        },
      ],
    },
    blocked: {
      source: { type: 'sine', frequency: { start: 150, end: 95 } },
      filter: { type: 'lowpass', frequency: 450 },
      envelope: { attack: 0.002, decay: 0.045 },
      gain: 0.12,
    },
  },
} as const satisfies SoundPatch

export type SoundName = keyof (typeof PATCH)['sounds']

type Cue = { sound: SoundName; detune?: number; velocity?: number }

const JITTER: Record<SoundName, number> = {
  tap: 8,
  select: 8,
  toggleOn: 5,
  toggleOff: 5,
  open: 4,
  close: 4,
  tick: 10,
  sliderTick: 6,
  key: 10,
  destructive: 5,
  blocked: 8,
  chirp: 8,
  command: 4,
  copy: 3,
  notification: 2,
  swoosh: 4,
  success: 2,
  error: 2,
  warning: 2,
}

function jitter(cents: number) {
  return (Math.random() * 2 - 1) * cents
}

function play(patch: { play: (name: string, opts?: object) => unknown }, cue: Cue) {
  lastGlobalCueAt = Date.now()
  patch.play(cue.sound, {
    detune: (cue.detune ?? 0) + jitter(JITTER[cue.sound]),
    velocity: (cue.velocity ?? 1) * (0.94 + Math.random() * 0.06),
  })
}

const TOGGLE_SLOTS = new Set([
  'switch',
  'checkbox',
  'toggle',
  'toggle-group-item',
  'radio-group-item',
  'context-menu-checkbox-item',
  'context-menu-radio-item',
  'dropdown-menu-checkbox-item',
  'dropdown-menu-radio-item',
  'menubar-checkbox-item',
  'menubar-radio-item',
])

const INTERACTIVE =
  '[data-slot], button, a[href], [role="button"], [role="option"], [role="menuitem"], input[type="checkbox"], input[type="radio"]'

const TEXT_ENTRY =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable]'

function isOn(el: Element) {

  if (el instanceof HTMLInputElement) return el.checked
  return (
    el.getAttribute('aria-checked') === 'true' ||
    el.getAttribute('aria-pressed') === 'true' ||
    el.getAttribute('data-checked') !== null
  )
}

function classify(el: HTMLElement): Cue | null {
  const slot = el.dataset.slot ?? ''

  const named = el.dataset.sound
  if (named && named in PATCH.sounds) return { sound: named as SoundName }

  if (
    TOGGLE_SLOTS.has(slot) ||
    el.matches(

      'input[type="checkbox"], input[type="radio"], [aria-pressed], [role="menuitemcheckbox"], [role="menuitemradio"]',
    )
  ) {

    return { sound: isOn(el) ? 'toggleOff' : 'toggleOn' }
  }

  if (el.dataset.variant === 'destructive') return { sound: 'destructive' }
  if (slot.endsWith('-close')) return { sound: 'close' }

  if (slot.endsWith('-clear') || slot.endsWith('-remove')) return { sound: 'chirp' }
  if (slot.endsWith('-trigger')) {

    const expanded = el.getAttribute('aria-expanded')
    if (expanded === null) return { sound: 'select' }
    return { sound: expanded === 'true' ? 'close' : 'open' }
  }
  if (slot.endsWith('-item') || slot.endsWith('-link') || slot.endsWith('-option')) {
    return { sound: 'select', detune: rowPitch(el) }
  }
  if (slot === 'slider-thumb' || slot === 'slider-track') return { sound: 'tick' }
  if (slot === 'button' || el.matches('button, a[href], [role="button"]')) {
    const soft = el.dataset.variant === 'ghost' || el.dataset.variant === 'link'
    return { sound: 'tap', velocity: soft ? 0.78 : 1 }
  }
  return null
}

function rowPitch(el: HTMLElement) {
  const siblings = el.parentElement?.children
  if (!siblings) return 0
  return Math.min([...siblings].indexOf(el), 7) * 55
}

function soundFor(target: Element, keyed = false): Cue | null {

  if (target.closest('.command-overlay')) {

    const pointed = keyed ? target.getAttribute('aria-activedescendant') : null
    const row = pointed ? document.getElementById(pointed) : target.closest('.command-option')
    if (!row) return null
    return { sound: row.querySelector('.command-option-more') ? 'chirp' : 'command' }
  }

  const labeled = target.closest('label')?.control ?? target

  if (labeled.closest(TEXT_ENTRY)) return null

  let el = labeled.closest<HTMLElement>(INTERACTIVE)
  while (el) {

    if (el.matches(':disabled, [aria-disabled="true"], [data-disabled]')) {
      return { sound: 'blocked' }
    }
    const cue = classify(el)
    if (cue) return cue
    el = el.parentElement?.closest<HTMLElement>(INTERACTIVE) ?? null
  }
  return null
}

function span(min: number, max: number, value: number) {
  return max === min ? 0 : Math.min(1, Math.max(0, (value - min) / (max - min)))
}

function sliderRange(el: HTMLElement) {
  if (el instanceof HTMLInputElement) {
    return {
      min: Number(el.min || 0),
      max: Number(el.max || 100),
      step: Math.abs(Number(el.step)) || 1,
    }
  }
  const read = (name: string, fallback: number) => {
    const value = Number(el.getAttribute(name))
    return Number.isFinite(value) ? value : fallback
  }
  return { min: read('aria-valuemin', 0), max: read('aria-valuemax', 100), step: 1 }
}

function SoundEffectListener() {
  const patch = usePatch(PATCH)
  const muted = useSoundMuted()

  const wasMuted = useRef(muted)
  useEffect(() => {
    const cameBack = wasMuted.current && !muted
    wasMuted.current = muted
    if (cameBack) play(patch, { sound: 'swoosh' })
  }, [muted, patch])

  useEffect(() => {
    if (!patch.ready) return

    const TICK_GAP_MS = 28
    const TICK_LAG_MS = 60
    const DRAG_SLOP_PX = 3

    let grab: { x: number; y: number; dragged: boolean } | null = null
    let nextTickAt = 0
    const queued = new Set<ReturnType<typeof setTimeout>>()

    const stopTicking = () => {
      for (const timer of queued) clearTimeout(timer)
      queued.clear()
      nextTickAt = 0
    }

    const tick = (detune: number, now: number) => {
      if (nextTickAt - now > TICK_LAG_MS) return false
      const wait = nextTickAt - now
      nextTickAt += TICK_GAP_MS
      const cue = { sound: 'sliderTick', detune } as const
      if (wait <= 0) {
        play(patch, cue)
        return true
      }
      const timer = setTimeout(() => {
        queued.delete(timer)
        play(patch, cue)
      }, wait)
      queued.add(timer)
      return true
    }

    const ratchet = (el: HTMLElement, from: number, to: number) => {
      const { min, max, step } = sliderRange(el)
      const crossed = Math.round(Math.abs(to - from) / step)
      if (!Number.isFinite(crossed) || crossed < 1) return

      const now = performance.now()
      nextTickAt = Math.max(nextTickAt, now)
      const direction = Math.sign(to - from)

      for (let i = 1; i <= crossed; i++) {

        const value = from + direction * step * i
        if (!tick(span(min, max, value) * 900, now)) break
      }
    }

    const onPointerDown = (event: PointerEvent) => {

      if (event.button !== 0 || !(event.target instanceof Element)) return
      const cue = soundFor(event.target)
      if (!cue) return
      if (cue.sound === 'tick') grab = { x: event.clientX, y: event.clientY, dragged: false }
      play(patch, cue)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      if (event.repeat || !(event.target instanceof Element)) return
      const typing = event.target.matches(TEXT_ENTRY)

      const driving = event.key === 'Enter' && event.target.closest('.command-overlay')
      if (typing && !driving) return
      const cue = soundFor(event.target, true)
      if (cue) play(patch, cue)
    }

    const onPointerMove = (event: PointerEvent) => {
      if (!grab || grab.dragged) return
      if (Math.hypot(event.clientX - grab.x, event.clientY - grab.y) > DRAG_SLOP_PX)
        grab.dragged = true
    }

    const onPointerUp = () => {
      if (grab) stopTicking()
      grab = null
    }

    const onContextMenu = () => play(patch, { sound: 'open' })

    const onInput = (event: Event) => {

      if (!event.isTrusted) return
      const el = event.target
      if (!(el instanceof HTMLInputElement) || !el.closest('[data-slot="input-otp"]')) return
      const deleting = (event as InputEvent).inputType?.startsWith('delete') ?? false
      play(patch, { sound: 'key', detune: el.value.length * 45 - (deleting ? 260 : 0) })
    }

    const observer = new MutationObserver((records) => {
      let slid = false

      for (const record of records) {
        const el = record.target
        if (!(el instanceof HTMLElement)) continue
        const value = el.getAttribute(record.attributeName ?? '')

        const entered = value !== null && value !== 'false' && value !== record.oldValue

        switch (record.attributeName) {
          case 'aria-valuenow': {
            if (slid || !el.matches('input[type="range"], [role="slider"]')) break

            if (value === null || record.oldValue === null) break

            if (grab && !grab.dragged) break
            slid = true
            if (grab) {
              ratchet(el, Number(record.oldValue), Number(value))
              break
            }
            const { min, max } = sliderRange(el)
            const now = performance.now()
            nextTickAt = Math.max(nextTickAt, now)
            tick(span(min, max, Number(value)) * 900, now)
            break
          }
          case 'data-success': {
            if (entered) play(patch, { sound: 'success' })
            break
          }
          case 'aria-invalid': {
            if (entered) play(patch, { sound: 'error' })
            break
          }
          default:
            break
        }
      }
    })

    observer.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeOldValue: true,
      attributeFilter: ['aria-valuenow', 'aria-invalid', 'data-success'],
    })

    document.addEventListener('pointerdown', onPointerDown, true)
    document.addEventListener('pointermove', onPointerMove, true)
    document.addEventListener('pointerup', onPointerUp, true)
    document.addEventListener('pointercancel', onPointerUp, true)
    document.addEventListener('keydown', onKeyDown, true)
    document.addEventListener('contextmenu', onContextMenu, true)
    document.addEventListener('input', onInput, true)
    return () => {
      observer.disconnect()
      stopTicking()
      document.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('pointermove', onPointerMove, true)
      document.removeEventListener('pointerup', onPointerUp, true)
      document.removeEventListener('pointercancel', onPointerUp, true)
      document.removeEventListener('keydown', onKeyDown, true)
      document.removeEventListener('contextmenu', onContextMenu, true)
      document.removeEventListener('input', onInput, true)
    }
  }, [patch])

  return null
}

const listeners = new Set<() => void>()

function subscribeMuted(onChange: () => void) {
  listeners.add(onChange)
  window.addEventListener('storage', onChange)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener('storage', onChange)
  }
}

function notify() {
  for (const onChange of listeners) onChange()
}

export function setSoundMuted(muted: boolean) {
  localStorage.setItem(STORAGE_KEY, muted ? '1' : '0')
  notify()
}

export function useSoundMuted() {
  return useSyncExternalStore(
    subscribeMuted,
    () => localStorage.getItem(STORAGE_KEY) === '1',
    () => false,
  )
}

export function setSoundVolume(volume: number) {
  localStorage.setItem(VOLUME_KEY, String(volume))
  notify()
}

export function useSoundVolume() {
  return useSyncExternalStore(
    subscribeMuted,
    () => {
      const stored = Number(localStorage.getItem(VOLUME_KEY))

      return Number.isFinite(stored) && stored > 0 && stored <= 1 ? stored : DEFAULT_VOLUME
    },
    () => DEFAULT_VOLUME,
  )
}

export function SoundEffects({ children }: { children: React.ReactNode }) {
  const muted = useSoundMuted()
  const volume = useSoundVolume()

  return (
    <SoundProvider enabled={!muted} volume={volume}>
      <SoundEffectListener />
      {children}
    </SoundProvider>
  )
}

const SPEAKER =
  'M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z'
const WAVE_INNER = 'M16 9a5 5 0 0 1 0 6'
const WAVE_OUTER = 'M19.364 18.364a9 9 0 0 0 0-12.728'
const SLASH = 'M2 2 22 22'

export function SoundToggle({ className, onClick, ...props }: React.ComponentProps<'button'>) {

  const muted = useSoundMuted()
  const maskId = useId()

  return (
    <button
      type="button"
      aria-label={muted ? 'Unmute interface sounds' : 'Mute interface sounds'}
      aria-pressed={muted}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) setSoundMuted(!muted)
      }}

      data-sound="swoosh"
      {...props}
      className={cn(
        'flex size-7 cursor-pointer items-center justify-center rounded text-shell-fg-faint transition-[transform,box-shadow] duration-100 ease-out outline-none hover:bg-foreground/5 hover:text-shell-fg-muted focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.96] motion-reduce:transition-none',
        className,
      )}
    >
      <svg
        data-muted={muted}
        viewBox="0 0 24 24"
        width={17}
        height={17}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >

        <mask id={maskId}>
          <rect width="24" height="24" fill="white" />
          <path className="sound-slash" d={SLASH} pathLength={1} stroke="black" strokeWidth={4} />
        </mask>
        <g mask={`url(#${maskId})`}>
          <path className="sound-speaker" d={SPEAKER} />
          <path className="sound-wave sound-wave-inner" d={WAVE_INNER} />
          <path className="sound-wave sound-wave-outer" d={WAVE_OUTER} />
        </g>
        <path className="sound-slash" d={SLASH} pathLength={1} />
      </svg>
    </button>
  )
}

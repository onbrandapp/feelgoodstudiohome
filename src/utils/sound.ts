export type SoundCue = 'hover' | 'select' | 'snap' | 'open' | 'close'

const STORAGE_KEY = 'fg-studio-sound'
const HOVER_COOLDOWN_MS = 75

let soundEnabled = false
let audioContext: AudioContext | null = null
let lastHoverAt = 0

function readStoredPreference(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'on'
  } catch {
    return false
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctx) return null
  if (!audioContext) {
    try {
      audioContext = new Ctx()
    } catch {
      return null
    }
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume().catch(() => {})
  }
  return audioContext
}

function triggerTone(
  ctx: AudioContext,
  opts: {
    type: OscillatorType
    freqStart: number
    freqEnd?: number
    peakGain: number
    attackMs: number
    durationMs: number
    delayMs?: number
  },
): void {
  const now = ctx.currentTime + (opts.delayMs ?? 0) / 1000
  const durationSec = opts.durationMs / 1000
  const attackSec = opts.attackMs / 1000

  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = opts.type
  osc.frequency.setValueAtTime(opts.freqStart, now)
  if (opts.freqEnd && opts.freqEnd !== opts.freqStart) {
    osc.frequency.exponentialRampToValueAtTime(opts.freqEnd, now + durationSec)
  }

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.linearRampToValueAtTime(opts.peakGain, now + attackSec)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + durationSec + 0.01)
}

export function getInitialSoundEnabled(): boolean {
  soundEnabled = readStoredPreference()
  return soundEnabled
}

export function isSoundEnabled(): boolean {
  return soundEnabled
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off')
    } catch {
      // ignore storage errors
    }
  }
  if (enabled) {
    playSoundCue('select')
  }
}

export function playSoundCue(cue: SoundCue): void {
  if (!soundEnabled || prefersReducedMotion()) return

  if (cue === 'hover') {
    const now = performance.now()
    if (now - lastHoverAt < HOVER_COOLDOWN_MS) return
    lastHoverAt = now
  }

  try {
    const ctx = getAudioContext()
    if (!ctx) return

    switch (cue) {
      case 'hover':
        triggerTone(ctx, {
          type: 'sine',
          freqStart: 620,
          freqEnd: 540,
          peakGain: 0.015,
          attackMs: 3,
          durationMs: 22,
        })
        break
      case 'select':
        triggerTone(ctx, {
          type: 'triangle',
          freqStart: 420,
          freqEnd: 560,
          peakGain: 0.035,
          attackMs: 4,
          durationMs: 48,
        })
        break
      case 'snap':
        triggerTone(ctx, {
          type: 'sine',
          freqStart: 360,
          freqEnd: 240,
          peakGain: 0.025,
          attackMs: 2,
          durationMs: 28,
        })
        break
      case 'open':
        triggerTone(ctx, {
          type: 'sine',
          freqStart: 320,
          freqEnd: 460,
          peakGain: 0.03,
          attackMs: 5,
          durationMs: 62,
        })
        break
      case 'close':
        triggerTone(ctx, {
          type: 'sine',
          freqStart: 420,
          freqEnd: 280,
          peakGain: 0.024,
          attackMs: 4,
          durationMs: 52,
        })
        break
    }
  } catch {
    // silently ignore WebAudio failures
  }
}

import { useEffect, useState } from 'react';
import { loveData } from '../config/loveData';

export interface AudioState {
  isPlaying: boolean;
  isAvailable: boolean;
  isUnlocked: boolean;
  hasChecked: boolean;
}

type Listener = (state: AudioState) => void;

class QuietCinemaAudioEngine {
  private audio: HTMLAudioElement | null = null;
  private fadeFrame: number | null = null;
  private audioCtx: AudioContext | null = null;
  private listeners = new Set<Listener>();
  private checkStarted = false;
  private notFoundLogged = false;

  private state: AudioState = {
    isPlaying: false,
    isAvailable: true,
    isUnlocked: false,
    hasChecked: false,
  };

  private emit() {
    const snapshot = { ...this.state };
    this.listeners.forEach((listener) => listener(snapshot));
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener({ ...this.state });
    return () => {
      this.listeners.delete(listener);
    };
  }

  private ensureAudioElement(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (this.audio) return this.audio;

    const el = new Audio();
    el.src = loveData.audioPath;
    el.loop = true;
    el.preload = 'auto';
    el.volume = 0;

    el.addEventListener('error', () => {
      this.markMissing();
    });

    this.audio = el;
    return el;
  }

  private markMissing() {
    if (!this.notFoundLogged) {
      this.notFoundLogged = true;
      console.warn(`[audio] Could not load ${loveData.audioPath}`);
    }
    this.state = {
      ...this.state,
      isAvailable: false,
      isPlaying: false,
      hasChecked: true,
    };
    this.emit();
  }

  async verifyAudioAsset(): Promise<boolean> {
    if (this.checkStarted) return this.state.isAvailable;
    this.checkStarted = true;
    this.ensureAudioElement();

    try {
      const response = await fetch(loveData.audioPath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      const isHtmlFallback = contentType.toLowerCase().includes('text/html');

      if (!response.ok || isHtmlFallback) {
        this.markMissing();
        return false;
      }

      this.state = { ...this.state, isAvailable: true, hasChecked: true };
      this.emit();
      return true;
    } catch {
      this.markMissing();
      return false;
    }
  }

  private cancelFade() {
    if (this.fadeFrame !== null) {
      cancelAnimationFrame(this.fadeFrame);
      this.fadeFrame = null;
    }
  }

  private fadeVolume(target: number, durationMs: number, onDone?: () => void) {
    const el = this.audio;
    if (!el) {
      onDone?.();
      return;
    }

    this.cancelFade();
    const startVol = el.volume;
    const clampedTarget = Math.max(0, Math.min(1, target));
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = durationMs <= 0 ? 1 : Math.min(1, elapsed / durationMs);
      // Smooth cubic ease
      const eased = 1 - Math.pow(1 - t, 3);
      el.volume = Math.max(
        0,
        Math.min(1, startVol + (clampedTarget - startVol) * eased)
      );

      if (t < 1) {
        this.fadeFrame = requestAnimationFrame(step);
      } else {
        this.fadeFrame = null;
        onDone?.();
      }
    };

    this.fadeFrame = requestAnimationFrame(step);
  }

  /**
   * Synchronously primes audio playback on initial pointerdown inside Scene 0
   * so iOS Safari and Android Chrome retain autoplay permission after the 1.5s hold.
   */
  primeGesture() {
    void this.verifyAudioAsset();
    const el = this.ensureAudioElement();
    if (!el || !this.state.isAvailable) return;

    this.cancelFade();
    el.volume = 0;
    const p = el.play();
    if (p) {
      p.catch(() => {
        // Ignore if file missing or gesture not ready yet
      });
    }
  }

  cancelPrime() {
    if (this.state.isUnlocked) return;
    const el = this.audio;
    if (!el) return;
    this.cancelFade();
    el.pause();
    el.volume = 0;
    try {
      el.currentTime = 0;
    } catch {
      // Ignore if metadata not loaded
    }
  }

  async unlockAndFadeIn() {
    this.state = { ...this.state, isUnlocked: true };
    const available = await this.verifyAudioAsset();
    const el = this.ensureAudioElement();

    if (!el || !available) {
      this.emit();
      return;
    }

    try {
      if (el.paused) {
        el.volume = 0;
        await el.play();
      }
      this.state = { ...this.state, isPlaying: true, isUnlocked: true };
      this.emit();
      this.fadeVolume(loveData.targetVolume, 1500);
    } catch {
      this.state = { ...this.state, isPlaying: false, isUnlocked: true };
      this.emit();
    }
  }

  async togglePlayback() {
    const el = this.ensureAudioElement();
    if (!this.state.isAvailable || !el) return;

    if (this.state.isPlaying) {
      this.state = { ...this.state, isPlaying: false };
      this.emit();
      this.fadeVolume(0, 420, () => {
        el.pause();
      });
    } else {
      try {
        el.volume = 0;
        await el.play();
        this.state = { ...this.state, isPlaying: true };
        this.emit();
        this.fadeVolume(loveData.targetVolume, 850);
      } catch {
        this.state = { ...this.state, isPlaying: false };
        this.emit();
      }
    }
  }

  resetToGate() {
    const el = this.audio;
    this.cancelFade();
    if (el) {
      this.fadeVolume(0, 350, () => {
        el.pause();
        try {
          el.currentTime = 0;
        } catch {
          // Ignore
        }
      });
    }
    this.state = {
      ...this.state,
      isPlaying: false,
      isUnlocked: false,
    };
    this.emit();
  }

  /**
   * Subtle warm Web Audio chord chime when sealing the promise in Scene 6.
   */
  playPromiseChime() {
    if (typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!this.audioCtx) {
        this.audioCtx = new AudioCtx();
      }
      const ctx = this.audioCtx;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      const now = ctx.currentTime;
      // Warm Fmaj9 cinematic voicing: F3, C4, E4, G4, A4
      const notes = [174.61, 261.63, 329.63, 392.0, 440.0];

      const master = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1150, now);

      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(0.11, now + 0.35);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 3.6);

      filter.connect(master);
      master.connect(ctx.destination);

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();
        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);

        noteGain.gain.setValueAtTime(0.0001, now + idx * 0.06);
        noteGain.gain.linearRampToValueAtTime(
          0.22 / (idx * 0.3 + 1),
          now + idx * 0.06 + 0.18
        );
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

        osc.connect(noteGain);
        noteGain.connect(filter);

        osc.start(now + idx * 0.06);
        osc.stop(now + 3.7);
      });
    } catch {
      // AudioContext unavailable — fail silently
    }
  }
}

export const audioEngine = new QuietCinemaAudioEngine();

export function useAudioState(): AudioState {
  const [state, setState] = useState<AudioState>({
    isPlaying: false,
    isAvailable: true,
    isUnlocked: false,
    hasChecked: false,
  });

  useEffect(() => {
    return audioEngine.subscribe(setState);
  }, []);

  return state;
}

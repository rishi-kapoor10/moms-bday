import { useCallback, useEffect, useRef, useState } from 'react';
import { OPTIONAL_AUDIO_SRC } from '../data/photosConfig';

const PENTATONIC_FREQS = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

/**
 * useSoundEffects
 * ---------------
 * Optional Web Audio API synthesizer + optional external audio track.
 * Never autoplays; sound only starts after explicit user interaction.
 */
export function useSoundEffects() {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioCtxRef = useRef(null);
  const ambientTimerRef = useRef(null);
  const htmlAudioRef = useRef(null);
  const stepRef = useRef(0);

  const ensureContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const stopAmbient = useCallback(() => {
    if (ambientTimerRef.current) {
      clearInterval(ambientTimerRef.current);
      ambientTimerRef.current = null;
    }
    if (htmlAudioRef.current) {
      try {
        htmlAudioRef.current.pause();
      } catch {
        // ignore
      }
    }
  }, []);

  const playGentleNote = useCallback((freq, duration = 2.4, volume = 0.032) => {
    const ctx = ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    } catch {
      // ignore audio context errors
    }
  }, [ensureContext]);

  const startAmbient = useCallback(() => {
    stopAmbient();

    if (OPTIONAL_AUDIO_SRC) {
      try {
        if (!htmlAudioRef.current) {
          htmlAudioRef.current = new Audio(OPTIONAL_AUDIO_SRC);
          htmlAudioRef.current.loop = true;
          htmlAudioRef.current.volume = 0.28;
        }
        htmlAudioRef.current.play().catch(() => {});
        return;
      } catch {
        // Fallback to Web Audio gentle harmonic notes
      }
    }

    const chordCycle = [
      [261.63, 329.63, 392.0],
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
      [196.0, 246.94, 293.66],
    ];

    const triggerPhrase = () => {
      const chord = chordCycle[stepRef.current % chordCycle.length];
      stepRef.current += 1;
      chord.forEach((freq, idx) => {
        setTimeout(() => {
          playGentleNote(freq, 2.8, 0.024);
        }, idx * 240);
      });
    };

    triggerPhrase();
    ambientTimerRef.current = setInterval(triggerPhrase, 3600);
  }, [playGentleNote, stopAmbient]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        ensureContext();
        startAmbient();
      } else {
        stopAmbient();
      }
      return next;
    });
  }, [ensureContext, startAmbient, stopAmbient]);

  const playStarChime = useCallback(
    (index = 0) => {
      if (!soundEnabled) return;
      const freq = PENTATONIC_FREQS[index % PENTATONIC_FREQS.length];
      playGentleNote(freq, 1.4, 0.045);
      setTimeout(() => playGentleNote(freq * 1.5, 1.1, 0.022), 90);
    },
    [soundEnabled, playGentleNote]
  );

  const playEnvelopeOpen = useCallback(() => {
    if (!soundEnabled) return;
    playGentleNote(440, 1.2, 0.036);
    setTimeout(() => playGentleNote(554.37, 1.4, 0.032), 120);
  }, [soundEnabled, playGentleNote]);

  const playCandleBlow = useCallback(() => {
    if (!soundEnabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    try {
      const bufferSize = Math.floor(ctx.sampleRate * 0.65);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 520;
      filter.Q.value = 1.4;

      const gain = ctx.createGain();
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);

      setTimeout(() => {
        playGentleNote(659.25, 1.4, 0.04);
        setTimeout(() => playGentleNote(783.99, 1.6, 0.035), 140);
      }, 250);
    } catch {
      // ignore
    }
  }, [soundEnabled, ensureContext, playGentleNote]);

  const playFinalLetter = useCallback(() => {
    if (!soundEnabled) return;
    [261.63, 329.63, 392.0, 523.25].forEach((freq, idx) => {
      setTimeout(() => playGentleNote(freq, 2.8, 0.034), idx * 170);
    });
  }, [soundEnabled, playGentleNote]);

  useEffect(() => {
    return () => {
      stopAmbient();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopAmbient]);

  return {
    soundEnabled,
    toggleSound,
    playStarChime,
    playEnvelopeOpen,
    playCandleBlow,
    playFinalLetter,
  };
}

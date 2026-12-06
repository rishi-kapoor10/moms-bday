import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * useMicrophoneBlow
 * -----------------
 * Requests microphone access ONLY when startListening() is explicitly called.
 * Calibrates ambient noise briefly, detects a sustained breath/blow signal,
 * and immediately stops the stream on success, cancel, timeout, or unmount.
 * Never records, stores, or transmits audio.
 */
export function useMicrophoneBlow({ onDetected }) {
  const [status, setStatus] = useState('idle'); // idle | requesting | calibrating | listening | detected | error
  const [level, setLevel] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');

  const streamRef = useRef(null);
  const audioCtxRef = useRef(null);
  const rafRef = useRef(null);
  const timeoutRef = useRef(null);
  const onDetectedRef = useRef(onDetected);

  useEffect(() => {
    onDetectedRef.current = onDetected;
  }, [onDetected]);

  const cleanup = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {
          // ignore
        }
      });
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      try {
        if (audioCtxRef.current.state !== 'closed') {
          audioCtxRef.current.close();
        }
      } catch {
        // ignore
      }
      audioCtxRef.current = null;
    }
  }, []);

  useEffect(() => cleanup, [cleanup]);

  const stopListening = useCallback(() => {
    cleanup();
    setLevel(0);
    setStatus('idle');
    setErrorMessage('');
  }, [cleanup]);

  const startListening = useCallback(async () => {
    cleanup();
    setErrorMessage('');
    setLevel(0);

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setStatus('error');
      setErrorMessage(
        'Microphone access is not supported in this browser. You can tap the button below to blow out the candles instead.'
      );
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      setStatus('error');
      setErrorMessage(
        'Audio analysis is unavailable here. You can tap to blow out the candles anytime.'
      );
      return;
    }

    setStatus('requesting');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
        video: false,
      });

      streamRef.current = stream;
      const audioCtx = new AudioCtx();
      audioCtxRef.current = audioCtx;
      if (audioCtx.state === 'suspended') {
        await audioCtx.resume();
      }

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.65;
      source.connect(analyser);

      const timeData = new Uint8Array(analyser.fftSize);
      const freqData = new Uint8Array(analyser.frequencyBinCount);

      setStatus('calibrating');
      const startedAt = performance.now();
      const calibrationSamples = [];
      let baseline = 0.02;
      let calibrated = false;
      let sustainedFrames = 0;

      // Safety timeout after 22 seconds so the mic never stays open indefinitely
      timeoutRef.current = setTimeout(() => {
        cleanup();
        setLevel(0);
        setStatus('error');
        setErrorMessage(
          'We did not hear a steady blow — no worries at all! You can try again or simply tap to blow out the candles.'
        );
      }, 22000);

      const sampleLoop = () => {
        if (!streamRef.current || !audioCtxRef.current) return;

        analyser.getByteTimeDomainData(timeData);
        analyser.getByteFrequencyData(freqData);

        let sumSquares = 0;
        for (let i = 0; i < timeData.length; i += 1) {
          const normalized = (timeData[i] - 128) / 128;
          sumSquares += normalized * normalized;
        }
        const rms = Math.sqrt(sumSquares / timeData.length);

        // Breath/wind has strong energy in lower frequency bins
        let lowBandSum = 0;
        const lowBins = Math.min(28, freqData.length);
        for (let i = 1; i < lowBins; i += 1) {
          lowBandSum += freqData[i];
        }
        const lowBandAvg = lowBandSum / (lowBins - 1) / 255;
        const combinedEnergy = rms * 0.7 + lowBandAvg * 0.35;

        const elapsed = performance.now() - startedAt;

        if (!calibrated) {
          calibrationSamples.push(combinedEnergy);
          if (elapsed >= 420) {
            const avg =
              calibrationSamples.reduce((acc, v) => acc + v, 0) /
              Math.max(1, calibrationSamples.length);
            baseline = Math.max(0.015, avg);
            calibrated = true;
            setStatus('listening');
          }
          rafRef.current = requestAnimationFrame(sampleLoop);
          return;
        }

        const threshold = Math.max(baseline * 2.35, baseline + 0.055, 0.085);
        const meterPercent = Math.min(
          100,
          Math.max(0, Math.round(((combinedEnergy - baseline * 0.6) / threshold) * 80))
        );
        setLevel(meterPercent);

        if (combinedEnergy >= threshold) {
          sustainedFrames += 1;
        } else {
          sustainedFrames = Math.max(0, sustainedFrames - 1);
        }

        // Require ~12 frames (~200ms) of sustained airflow to avoid clicks/bumps
        if (sustainedFrames >= 12) {
          cleanup();
          setLevel(100);
          setStatus('detected');
          onDetectedRef.current?.();
          return;
        }

        rafRef.current = requestAnimationFrame(sampleLoop);
      };

      rafRef.current = requestAnimationFrame(sampleLoop);
    } catch (err) {
      cleanup();
      setStatus('error');
      if (err && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError')) {
        setErrorMessage(
          'Microphone permission was declined. That is completely okay — tap "Tap to Blow Out the Candles" to make your wish.'
        );
      } else if (err && err.name === 'NotFoundError') {
        setErrorMessage(
          'No microphone was found on this device. Please use "Tap to Blow Out the Candles" below.'
        );
      } else {
        setErrorMessage(
          'Could not access the microphone right now. Please tap "Tap to Blow Out the Candles" below.'
        );
      }
    }
  }, [cleanup]);

  return {
    status,
    level,
    errorMessage,
    startListening,
    stopListening,
  };
}

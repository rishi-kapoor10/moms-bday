import { Volume2, VolumeX } from 'lucide-react';

export function SoundToggle({ soundEnabled, onToggle }) {
  return (
    <button
      type="button"
      className="icon-pill-btn"
      onClick={onToggle}
      aria-pressed={soundEnabled}
      aria-label={soundEnabled ? 'Mute gentle music and chimes' : 'Enable gentle music and chimes'}
    >
      {soundEnabled ? (
        <>
          <Volume2 size={16} aria-hidden="true" />
          <span>Sound On</span>
        </>
      ) : (
        <>
          <VolumeX size={16} aria-hidden="true" />
          <span>Gentle Sound</span>
        </>
      )}
    </button>
  );
}

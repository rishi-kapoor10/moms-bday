import { useEffect } from 'react';
import { X } from 'lucide-react';

export function EnvelopeCard({ letter, isOpened, onOpen }) {
  return (
    <button
      type="button"
      className={`envelope-card ${isOpened ? 'is-opened' : ''}`}
      onClick={() => onOpen(letter)}
      aria-label={`Open ${letter.numberLabel}: ${letter.title}${isOpened ? ' (already opened)' : ''}`}
    >
      <div className="envelope-flap" aria-hidden="true" />
      <div className="wax-seal" aria-hidden="true">
        {letter.sealText}
      </div>
      <div>
        <div className="envelope-number">{letter.numberLabel}</div>
        <h3 className="envelope-title">{letter.title}</h3>
      </div>
      <div className="envelope-status">
        {isOpened ? 'Opened · Read again' : 'Tap to open envelope'}
      </div>
    </button>
  );
}

export function LetterModal({ letter, onClose }) {
  useEffect(() => {
    if (!letter) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [letter, onClose]);

  if (!letter) return null;

  return (
    <div
      className="letter-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="active-letter-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <article className="letter-paper">
        <button
          type="button"
          className="letter-close-btn"
          onClick={onClose}
          aria-label="Close letter and return to envelopes"
        >
          <X size={15} aria-hidden="true" />
          <span>Fold Letter</span>
        </button>

        <p className="eyebrow" style={{ marginBottom: '6px' }}>
          {letter.numberLabel}
        </p>
        <h3 id="active-letter-title" className="letter-paper-title">
          {letter.title}
        </h3>

        <div className="letter-paper-body">
          {letter.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  );
}

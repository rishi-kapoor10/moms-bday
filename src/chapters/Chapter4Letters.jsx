import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { CHAPTER_4_CONTENT } from '../data/storyContent';
import { EnvelopeCard, LetterModal } from '../components/EnvelopeCard';
import { PolaroidGallery } from '../components/PolaroidGallery';

const DISCOVERY_LABELS = [
  'Four letters waiting to be opened.',
  'One little letter discovered.',
  'Two little letters discovered.',
  'Three little letters discovered.',
  'All four little letters discovered.',
];

export function Chapter4Letters({
  chapterPhotos,
  openedIds,
  setOpenedIds,
  onPlayEnvelopeOpen,
  onPlayFinalLetter,
  onRestart,
}) {
  const [activeLetter, setActiveLetter] = useState(null);

  const letters = CHAPTER_4_CONTENT.letters;
  const allOpened = openedIds.size === letters.length;

  const handleOpenLetter = (letter) => {
    setActiveLetter(letter);
    setOpenedIds((prev) => {
      const next = new Set(prev);
      next.add(letter.id);
      return next;
    });

    if (letter.isFinal) {
      onPlayFinalLetter?.();
    } else {
      onPlayEnvelopeOpen?.();
    }
  };

  return (
    <section className="chapter-stage" aria-labelledby="chapter-4-heading">
      <div className="sunlight-wash" aria-hidden="true" />

      <div className="chapter-container">
        <div className="reveal-stagger">
          <p className="eyebrow">Chapter Four · From My Heart</p>
          <h1 id="chapter-4-heading" className="serif-heading">
            {CHAPTER_4_CONTENT.heading}
          </h1>

          <div className="letters-intro">
            {CHAPTER_4_CONTENT.openingMessage.map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>
        </div>

        <p
          style={{
            fontSize: '0.88rem',
            letterSpacing: '0.04em',
            color: 'var(--color-cocoa-muted)',
            margin: '0 0 8px',
          }}
          role="status"
          aria-live="polite"
        >
          {DISCOVERY_LABELS[openedIds.size] || DISCOVERY_LABELS[4]}
        </p>

        <div className="envelopes-grid">
          {letters.map((letter) => (
            <EnvelopeCard
              key={letter.id}
              letter={letter}
              isOpened={openedIds.has(letter.id)}
              onOpen={handleOpenLetter}
            />
          ))}
        </div>

        {allOpened && (
          <div className="finale-card">
            <p
              style={{
                margin: '0 0 10px',
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '1.25rem',
                color: 'var(--color-gold)',
              }}
            >
              {CHAPTER_4_CONTENT.finale.eyebrow}
            </p>
            <p className="finale-statement">{CHAPTER_4_CONTENT.finale.statement}</p>
            <h2 className="serif-subheading" style={{ marginBottom: '6px' }}>
              {CHAPTER_4_CONTENT.finale.closingTitle}
            </h2>
            <p
              className="handwritten"
              style={{ color: 'var(--color-rose)', margin: '0 0 24px' }}
            >
              {CHAPTER_4_CONTENT.finale.signature}
            </p>
            <button type="button" className="btn-primary" onClick={onRestart}>
              <RotateCcw size={16} aria-hidden="true" />
              <span>{CHAPTER_4_CONTENT.finale.restartButton}</span>
            </button>
          </div>
        )}

        {chapterPhotos.length > 0 && (
          <PolaroidGallery
            photos={chapterPhotos}
            title="Moments I Carry With Me"
            editable={false}
          />
        )}
      </div>

      <LetterModal letter={activeLetter} onClose={() => setActiveLetter(null)} />
    </section>
  );
}

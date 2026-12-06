import { useMemo, useState } from 'react';
import { ArrowRight, Sparkles, Star, X } from 'lucide-react';
import { CHAPTER_3_CONTENT } from '../data/storyContent';
import { PolaroidGallery } from '../components/PolaroidGallery';

export function Chapter3Stars({
  chapterPhotos,
  discoveredIds,
  setDiscoveredIds,
  onPlayStarChime,
  onProceed,
}) {
  const [activeStarId, setActiveStarId] = useState(null);

  const stars = CHAPTER_3_CONTENT.stars;
  const totalStars = stars.length;
  const discoveredCount = discoveredIds.size;
  const allDiscovered = discoveredCount === totalStars;

  const starsById = useMemo(() => {
    const map = new Map();
    stars.forEach((s) => map.set(s.id, s));
    return map;
  }, [stars]);

  const activeStar = activeStarId ? starsById.get(activeStarId) : null;

  const selectStar = (star, index) => {
    setActiveStarId(star.id);
    setDiscoveredIds((prev) => {
      if (prev.has(star.id)) return prev;
      const next = new Set(prev);
      next.add(star.id);
      return next;
    });
    onPlayStarChime?.(index);
  };

  const openNextUndiscovered = () => {
    const nextIdx = stars.findIndex((s) => !discoveredIds.has(s.id));
    if (nextIdx >= 0) {
      selectStar(stars[nextIdx], nextIdx);
    }
  };

  return (
    <section className="chapter-stage" aria-labelledby="chapter-3-heading">
      <div className="chapter-container">
        <div className="stars-header reveal-stagger">
          <p className="eyebrow">Chapter Three · A Sky of Gratitude</p>
          <h1 id="chapter-3-heading" className="serif-heading">
            {CHAPTER_3_CONTENT.heading}
          </h1>
          <p className="lead-copy" style={{ fontSize: '1.12rem', color: '#fff8ec' }}>
            {CHAPTER_3_CONTENT.supportingMessage}
          </p>
          {CHAPTER_3_CONTENT.introParagraphs.map((para, idx) => (
            <p key={idx} className="lead-copy" style={{ marginBottom: '10px' }}>
              {para}
            </p>
          ))}
        </div>

        <div className="star-progress-pill" role="status" aria-live="polite">
          <Star size={14} color="var(--color-gold-light)" aria-hidden="true" />
          <span>
            You&apos;ve discovered {discoveredCount} of {totalStars} little thank-yous.
          </span>
        </div>

        <div
          className="constellation-board"
          role="region"
          aria-label="Interactive star constellation of thank-you messages"
        >
          {allDiscovered && <div className="star-burst-overlay" aria-hidden="true" />}

          <svg
            className="constellation-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {CHAPTER_3_CONTENT.constellationEdges.map(([fromId, toId]) => {
              const fromStar = starsById.get(fromId);
              const toStar = starsById.get(toId);
              if (!fromStar || !toStar) return null;

              const fromLit = discoveredIds.has(fromId);
              const toLit = discoveredIds.has(toId);
              if (!fromLit && !toLit) return null;

              const bothLit = fromLit && toLit;

              return (
                <line
                  key={`${fromId}-${toId}`}
                  x1={fromStar.x}
                  y1={fromStar.y}
                  x2={toStar.x}
                  y2={toStar.y}
                  className={`constellation-line ${bothLit ? 'is-lit' : ''}`}
                  strokeOpacity={bothLit ? 0.85 : 0.35}
                />
              );
            })}
          </svg>

          {stars.map((star, index) => {
            const isDiscovered = discoveredIds.has(star.id);
            const isActive = activeStarId === star.id;

            return (
              <button
                key={star.id}
                type="button"
                className={`star-node ${isDiscovered ? 'is-discovered' : ''} ${
                  isActive ? 'is-active' : ''
                }`}
                style={{
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                }}
                onClick={() => selectStar(star, index)}
                aria-label={`Star ${star.id}: ${star.name}${
                  isDiscovered ? ' (discovered)' : ' (tap to read thank you)'
                }`}
              >
                <span
                  className="star-halo"
                  style={{
                    animationDelay: `${(index % 5) * 0.45}s`,
                  }}
                  aria-hidden="true"
                />
                <span
                  className="star-core"
                  style={{
                    width: `${Math.round(11 * star.size)}px`,
                    height: `${Math.round(11 * star.size)}px`,
                    animationDelay: `${(index % 6) * 0.35}s`,
                  }}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {activeStar && (
          <div className="star-message-card" role="region" aria-live="polite">
            <p className="star-message-label">
              Star {activeStar.id} of {totalStars} · {activeStar.name}
            </p>
            <blockquote className="star-message-quote">
              &ldquo;{activeStar.message}&rdquo;
            </blockquote>
            <div className="star-card-actions">
              {!allDiscovered && (
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={openNextUndiscovered}
                >
                  <Sparkles size={15} aria-hidden="true" />
                  <span>Light Another Star</span>
                </button>
              )}
              <button
                type="button"
                className="btn-ghost"
                onClick={() => setActiveStarId(null)}
              >
                <X size={15} aria-hidden="true" />
                <span>Close Card</span>
              </button>
            </div>
          </div>
        )}

        {!activeStar && !allDiscovered && (
          <div style={{ marginTop: '14px' }}>
            <button
              type="button"
              className="btn-ghost"
              onClick={openNextUndiscovered}
            >
              <Sparkles size={15} aria-hidden="true" />
              <span>
                {discoveredCount === 0
                  ? 'Tap any glowing star above — or start with the first'
                  : 'Visit the next unlit star'}
              </span>
            </button>
          </div>
        )}

        {allDiscovered && (
          <div className="stars-completion-card">
            <h2 className="serif-subheading" style={{ color: '#fff8ec' }}>
              {CHAPTER_3_CONTENT.completionHeading}
            </h2>
            <p className="lead-copy" style={{ marginBottom: '22px' }}>
              {CHAPTER_3_CONTENT.completionSubtext}
            </p>
            <button type="button" className="btn-primary" onClick={onProceed}>
              <span>{CHAPTER_3_CONTENT.nextChapterButton}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        )}

        {chapterPhotos.length > 0 && (
          <PolaroidGallery
            photos={chapterPhotos}
            title="Starlight Keepsakes"
            editable={false}
          />
        )}
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ArrowRight, Heart, ImagePlus, Sparkles } from 'lucide-react';
import { CHAPTER_1_CONTENT } from '../data/storyContent';
import { PolaroidGallery } from '../components/PolaroidGallery';

export function Chapter1Opening({
  coverPhoto,
  chapterPhotos,
  onTriggerBurst,
  onProceed,
  onAddFiles,
  onUpdatePhoto,
  onReplacePhotoFile,
  onRemovePhoto,
}) {
  const [isLeaving, setIsLeaving] = useState(false);
  const [showMemories, setShowMemories] = useState(false);
  const [coverError, setCoverError] = useState(false);

  const handleStepInside = () => {
    if (isLeaving) return;
    setIsLeaving(true);
    onTriggerBurst();
    setTimeout(() => {
      onProceed();
    }, 560);
  };

  const hasPhotos = chapterPhotos.length > 0;

  return (
    <section className="chapter-stage" aria-labelledby="chapter-1-heading">
      <div className="chapter-container">
        <div className={`opening-card reveal-stagger ${isLeaving ? 'is-leaving' : ''}`}>
          <span className="gold-corner tl" aria-hidden="true" />
          <span className="gold-corner tr" aria-hidden="true" />
          <span className="gold-corner bl" aria-hidden="true" />
          <span className="gold-corner br" aria-hidden="true" />

          {coverPhoto && coverPhoto.src && !coverError ? (
            <div className="cover-medallion">
              <img
                src={coverPhoto.src}
                alt={coverPhoto.alt || 'Cover photograph for Maa'}
                onError={() => setCoverError(true)}
              />
            </div>
          ) : (
            <div className="crest-emblem" aria-hidden="true">
              <Heart size={26} strokeWidth={1.6} />
            </div>
          )}

          <p className="eyebrow">{CHAPTER_1_CONTENT.eyebrow}</p>
          <h1 id="chapter-1-heading" className="serif-heading">
            {CHAPTER_1_CONTENT.heading}
          </h1>

          <div className="opening-letter-body">
            {CHAPTER_1_CONTENT.openingNote.map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>

          <div className="opening-cta-wrap">
            <button
              type="button"
              className="btn-primary"
              onClick={handleStepInside}
              disabled={isLeaving}
            >
              <span>{CHAPTER_1_CONTENT.primaryButton}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            <p className="handwritten opening-hand-caption">
              {CHAPTER_1_CONTENT.handwrittenCaption}
            </p>
          </div>
        </div>

        <div className="opening-memories-bar">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            <label className="btn-ghost" style={{ cursor: 'pointer' }}>
              <ImagePlus size={16} aria-hidden="true" />
              <span>{CHAPTER_1_CONTENT.memoriesButton}</span>
              <input
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={async (e) => {
                  if (e.target.files?.length) {
                    await onAddFiles(e.target.files, 1);
                    setShowMemories(true);
                  }
                  e.target.value = '';
                }}
              />
            </label>

            {hasPhotos && (
              <button
                type="button"
                className="btn-ghost"
                onClick={() => setShowMemories((prev) => !prev)}
              >
                <Sparkles size={15} aria-hidden="true" />
                <span>
                  {showMemories
                    ? 'Hide Memory Polaroids'
                    : `View Our Memories (${chapterPhotos.length})`}
                </span>
              </button>
            )}
          </div>

          {(showMemories || hasPhotos) && (
            <PolaroidGallery
              photos={chapterPhotos}
              title={CHAPTER_1_CONTENT.memoriesHeading}
              subtitle={CHAPTER_1_CONTENT.memoriesSubheading}
              editable
              onUpdatePhoto={onUpdatePhoto}
              onReplacePhotoFile={onReplacePhotoFile}
              onRemovePhoto={onRemovePhoto}
            />
          )}
        </div>
      </div>
    </section>
  );
}

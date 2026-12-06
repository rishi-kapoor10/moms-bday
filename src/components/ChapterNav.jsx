import { RotateCcw } from 'lucide-react';
import { CHAPTERS } from '../data/storyContent';

export function ChapterNav({
  currentChapter,
  maxUnlockedChapter,
  onSelectChapter,
  onRestart,
}) {
  const activeMeta = CHAPTERS.find((c) => c.id === currentChapter) || CHAPTERS[0];

  return (
    <nav className="chapter-nav" aria-label="Chapter progress">
      {CHAPTERS.map((chapter) => {
        const isCurrent = chapter.id === currentChapter;
        const isUnlocked = chapter.id <= maxUnlockedChapter;
        const isCompleted = chapter.id < currentChapter || (isUnlocked && !isCurrent);

        const label = isUnlocked
          ? `Chapter ${chapter.id}: ${chapter.title}`
          : `Chapter ${chapter.id} (upcoming)`;

        return (
          <button
            key={chapter.id}
            type="button"
            className={`chapter-dot-btn ${isCurrent ? 'is-current' : ''} ${
              isCompleted ? 'is-completed' : ''
            }`}
            disabled={!isUnlocked || isCurrent}
            onClick={() => onSelectChapter(chapter.id)}
            aria-label={label}
            aria-current={isCurrent ? 'step' : undefined}
            title={isUnlocked ? chapter.shortLabel : 'Locked until earlier chapter is complete'}
          >
            <span className="chapter-dot" aria-hidden="true" />
          </button>
        );
      })}

      <span className="chapter-marker-label">
        {currentChapter} / {CHAPTERS.length} · {activeMeta.shortLabel}
      </span>

      {currentChapter > 1 && (
        <button
          type="button"
          className="chapter-dot-btn"
          onClick={onRestart}
          aria-label="Restart journey from Chapter 1"
          title="Read from the beginning"
        >
          <RotateCcw size={14} aria-hidden="true" />
        </button>
      )}
    </nav>
  );
}

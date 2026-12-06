import { useCallback, useEffect, useRef, useState } from 'react';
import { Images } from 'lucide-react';
import { CHAPTERS } from './data/storyContent';
import { STATIC_PHOTOS } from './data/photosConfig';
import { AmbientParticles } from './components/AmbientParticles';
import { ChapterNav } from './components/ChapterNav';
import { SoundToggle } from './components/SoundToggle';
import { PhotoManagerModal } from './components/PhotoManagerModal';
import { Chapter1Opening } from './chapters/Chapter1Opening';
import { Chapter2Birthday } from './chapters/Chapter2Birthday';
import { Chapter3Stars } from './chapters/Chapter3Stars';
import { Chapter4Letters } from './chapters/Chapter4Letters';
import { usePhotoStore } from './hooks/usePhotoStore';
import { useSoundEffects } from './hooks/useSoundEffects';

const HIDE_CUSTOMISER_KEY = 'maa-hide-photo-customiser';
const INITIAL_CANDLES = [false, false, false, false, false];

export function App() {
  const [currentChapter, setCurrentChapter] = useState(1);
  const [maxUnlockedChapter, setMaxUnlockedChapter] = useState(1);
  const [journeyKey, setJourneyKey] = useState(0);
  const [transitionMode, setTransitionMode] = useState(null); // null | 'to-warm' | 'to-night'
  const [burstKey, setBurstKey] = useState(0);

  // Preserved progress across chapters within the current journey
  const [candlesOut, setCandlesOut] = useState(INITIAL_CANDLES);
  const [celebratingCake, setCelebratingCake] = useState(false);
  const [showSurprises, setShowSurprises] = useState(false);
  const [openedGifts, setOpenedGifts] = useState(() => new Set());
  const [discoveredStarIds, setDiscoveredStarIds] = useState(() => new Set());
  const [openedLetterIds, setOpenedLetterIds] = useState(() => new Set());

  const [photoManagerOpen, setPhotoManagerOpen] = useState(false);
  const [hideTriggerButton, setHideTriggerButton] = useState(() => {
    try {
      return window.localStorage.getItem(HIDE_CUSTOMISER_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const maxUnlockedRef = useRef(maxUnlockedChapter);
  useEffect(() => {
    maxUnlockedRef.current = maxUnlockedChapter;
  }, [maxUnlockedChapter]);

  const transitionTimerRef = useRef([]);
  useEffect(() => {
    return () => {
      transitionTimerRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const photoStore = usePhotoStore();
  const sound = useSoundEffects();

  const currentMeta = CHAPTERS.find((c) => c.id === currentChapter) || CHAPTERS[0];
  const isNight = currentMeta.theme === 'night';

  useEffect(() => {
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isNight ? '#10172D' : '#FAF6EF');
    }
  }, [isNight]);

  const transitionToChapter = useCallback((targetChapter, pushHistory = true) => {
    transitionTimerRef.current.forEach((id) => clearTimeout(id));
    transitionTimerRef.current = [];

    const clamped = Math.max(1, Math.min(4, targetChapter));
    const mode = clamped === 3 ? 'to-night' : 'to-warm';
    setTransitionMode(mode);

    const swapTimer = setTimeout(() => {
      setCurrentChapter(clamped);
      setMaxUnlockedChapter((prev) => Math.max(prev, clamped));
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (pushHistory && typeof window !== 'undefined') {
        window.history.pushState({ chapter: clamped }, '', `#chapter-${clamped}`);
      }
    }, 340);

    const clearTimer = setTimeout(() => {
      setTransitionMode(null);
    }, 760);

    transitionTimerRef.current.push(swapTimer, clearTimer);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    window.history.replaceState({ chapter: 1 }, '', '#chapter-1');

    const onPopState = (event) => {
      const stateChapter = Number(event.state?.chapter) || 1;
      const safeChapter = Math.min(stateChapter, maxUnlockedRef.current);
      transitionToChapter(safeChapter, false);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [transitionToChapter]);

  // Secret keyboard shortcut Ctrl/Cmd+Shift+M opens photo manager even if footer button is hidden
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        setPhotoManagerOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleRestart = useCallback(() => {
    setCandlesOut(INITIAL_CANDLES);
    setCelebratingCake(false);
    setShowSurprises(false);
    setOpenedGifts(new Set());
    setDiscoveredStarIds(new Set());
    setOpenedLetterIds(new Set());
    setJourneyKey((prev) => prev + 1);
    setMaxUnlockedChapter(1);
    transitionToChapter(1, true);
  }, [transitionToChapter]);

  const handleToggleHideTrigger = useCallback(() => {
    setHideTriggerButton((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(HIDE_CUSTOMISER_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleFooterSignatureClick = (e) => {
    if (e.detail === 3) {
      setPhotoManagerOpen(true);
    }
  };

  const isQuietFinale =
    currentChapter === 4 &&
    (openedLetterIds.size === 4 || openedLetterIds.has('letter-4'));

  return (
    <div
      className={`app-shell ${isNight ? 'night-theme' : ''} ${
        isQuietFinale ? 'is-quiet-finale' : ''
      }`}
      data-theme={currentMeta.theme}
    >
      <AmbientParticles theme={currentMeta.theme} burstKey={burstKey} />

      <div
        className={`chapter-transition-veil ${
          transitionMode ? `is-active ${transitionMode}` : ''
        }`}
        aria-hidden="true"
      />

      <header className="top-chrome">
        <ChapterNav
          currentChapter={currentChapter}
          maxUnlockedChapter={maxUnlockedChapter}
          onSelectChapter={(id) => transitionToChapter(id, true)}
          onRestart={handleRestart}
        />

        <div className="chrome-actions">
          <SoundToggle soundEnabled={sound.soundEnabled} onToggle={sound.toggleSound} />
        </div>
      </header>

      <main key={journeyKey}>
        {currentChapter === 1 && (
          <Chapter1Opening
            coverPhoto={photoStore.coverPhoto}
            chapterPhotos={photoStore.getPhotosForChapter(1)}
            onTriggerBurst={() => setBurstKey((prev) => prev + 1)}
            onProceed={() => transitionToChapter(2, true)}
            onAddFiles={photoStore.addFiles}
            onUpdatePhoto={photoStore.updatePhoto}
            onReplacePhotoFile={photoStore.replacePhotoFile}
            onRemovePhoto={photoStore.removePhoto}
          />
        )}

        {currentChapter === 2 && (
          <Chapter2Birthday
            chapterPhotos={photoStore.getPhotosForChapter(2)}
            candlesOut={candlesOut}
            setCandlesOut={setCandlesOut}
            celebrating={celebratingCake}
            setCelebrating={setCelebratingCake}
            showSurprises={showSurprises}
            setShowSurprises={setShowSurprises}
            openedGifts={openedGifts}
            setOpenedGifts={setOpenedGifts}
            onPlayCandleBlow={sound.playCandleBlow}
            onProceed={() => transitionToChapter(3, true)}
          />
        )}

        {currentChapter === 3 && (
          <Chapter3Stars
            chapterPhotos={photoStore.getPhotosForChapter(3)}
            discoveredIds={discoveredStarIds}
            setDiscoveredIds={setDiscoveredStarIds}
            onPlayStarChime={sound.playStarChime}
            onProceed={() => transitionToChapter(4, true)}
          />
        )}

        {currentChapter === 4 && (
          <Chapter4Letters
            chapterPhotos={photoStore.getPhotosForChapter(4)}
            openedIds={openedLetterIds}
            setOpenedIds={setOpenedLetterIds}
            onPlayEnvelopeOpen={sound.playEnvelopeOpen}
            onPlayFinalLetter={sound.playFinalLetter}
            onRestart={handleRestart}
          />
        )}
      </main>

      <footer className="discreet-footer">
        <span onClick={handleFooterSignatureClick} title="For Maa">
          For Maa, with all my love ♡
        </span>

        {!hideTriggerButton && (
          <button
            type="button"
            className="discreet-link-btn"
            onClick={() => setPhotoManagerOpen(true)}
          >
            <Images size={13} aria-hidden="true" />
            <span>Personalise Our Memories</span>
          </button>
        )}
      </footer>

      <PhotoManagerModal
        isOpen={photoManagerOpen}
        onClose={() => setPhotoManagerOpen(false)}
        storedPhotos={photoStore.storedPhotos}
        staticPhotosCount={STATIC_PHOTOS.length}
        storageNotice={photoStore.storageNotice}
        onDismissNotice={() => photoStore.setStorageNotice('')}
        onAddFiles={photoStore.addFiles}
        onUpdatePhoto={photoStore.updatePhoto}
        onReplacePhotoFile={photoStore.replacePhotoFile}
        onRemovePhoto={photoStore.removePhoto}
        onMovePhoto={photoStore.movePhoto}
        onSetCoverPhoto={photoStore.setCoverPhoto}
        onClearStoredPhotos={photoStore.clearStoredPhotos}
        hideTriggerButton={hideTriggerButton}
        onToggleHideTrigger={handleToggleHideTrigger}
      />
    </div>
  );
}

export default App;

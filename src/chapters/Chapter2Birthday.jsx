import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Gift, Mic, MicOff, Sparkles, Wind } from 'lucide-react';
import { CHAPTER_2_CONTENT } from '../data/storyContent';
import { BirthdayCake } from '../components/BirthdayCake';
import { ConfettiCanvas } from '../components/ConfettiCanvas';
import { PolaroidGallery } from '../components/PolaroidGallery';
import { useMicrophoneBlow } from '../hooks/useMicrophoneBlow';

export function Chapter2Birthday({
  chapterPhotos,
  candlesOut,
  setCandlesOut,
  celebrating,
  setCelebrating,
  showSurprises,
  setShowSurprises,
  openedGifts,
  setOpenedGifts,
  onPlayCandleBlow,
  onProceed,
}) {
  const [micPanelOpen, setMicPanelOpen] = useState(false);
  const sequenceTimersRef = useRef([]);

  const allOut = candlesOut.every(Boolean);

  useEffect(() => {
    return () => {
      sequenceTimersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const triggerCelebration = useCallback(() => {
    setCelebrating(true);
    setMicPanelOpen(false);
    onPlayCandleBlow?.();
  }, [onPlayCandleBlow]);

  const blowAllSequentially = useCallback(() => {
    sequenceTimersRef.current.forEach((id) => clearTimeout(id));
    sequenceTimersRef.current = [];

    let delayIndex = 0;
    candlesOut.forEach((isAlreadyOut, idx) => {
      if (isAlreadyOut) return;
      const timer = setTimeout(() => {
        setCandlesOut((prev) => {
          const next = [...prev];
          next[idx] = true;
          return next;
        });
      }, delayIndex * 140);
      sequenceTimersRef.current.push(timer);
      delayIndex += 1;
    });

    const celebrateTimer = setTimeout(() => {
      triggerCelebration();
    }, Math.max(1, delayIndex) * 140 + 180);
    sequenceTimersRef.current.push(celebrateTimer);
  }, [candlesOut, triggerCelebration]);

  const { status, level, errorMessage, startListening, stopListening } = useMicrophoneBlow({
    onDetected: blowAllSequentially,
  });

  const handleTapCandle = (index) => {
    setCandlesOut((prev) => {
      if (prev[index]) return prev;
      const next = [...prev];
      next[index] = true;
      if (next.every(Boolean)) {
        stopListening();
        setTimeout(() => triggerCelebration(), 200);
      }
      return next;
    });
  };

  const handleMicButtonClick = () => {
    if (status === 'listening' || status === 'calibrating' || status === 'requesting') {
      stopListening();
      setMicPanelOpen(false);
      return;
    }
    setMicPanelOpen(true);
    startListening();
  };

  const handleTapButtonClick = () => {
    stopListening();
    setMicPanelOpen(false);
    blowAllSequentially();
  };

  const toggleGift = (giftId) => {
    setOpenedGifts((prev) => {
      const next = new Set(prev);
      next.add(giftId);
      return next;
    });
  };

  const allGiftsOpened = openedGifts.size === CHAPTER_2_CONTENT.gifts.length;

  return (
    <section className="chapter-stage" aria-labelledby="chapter-2-heading">
      <ConfettiCanvas active={celebrating} />

      <div className="chapter-container">
        <div className="birthday-stage-card reveal-stagger">
          <div
            className={`candle-ambient-aura ${allOut ? 'is-blown' : ''}`}
            aria-hidden="true"
          />

          <p className="eyebrow">Chapter Two · A Little Celebration</p>
          <h1 id="chapter-2-heading" className="serif-heading">
            {CHAPTER_2_CONTENT.heading}
          </h1>
          <p className="lead-copy">{CHAPTER_2_CONTENT.supportingMessage}</p>
          <p className="birthday-signoff">{CHAPTER_2_CONTENT.birthdayLine}</p>

          <BirthdayCake
            candlesOut={candlesOut}
            onTapCandle={handleTapCandle}
            celebrating={celebrating}
          />

          {!allOut && (
            <div className="wish-prompt-box">
              <h2 className="wish-prompt-title">{CHAPTER_2_CONTENT.wishPrompt}</h2>
              <p className="lead-copy" style={{ marginBottom: '16px', fontSize: '0.96rem' }}>
                {CHAPTER_2_CONTENT.wishSubprompt}
              </p>

              <div className="candle-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleMicButtonClick}
                >
                  {status === 'listening' || status === 'calibrating' ? (
                    <>
                      <MicOff size={17} aria-hidden="true" />
                      <span>Cancel Microphone</span>
                    </>
                  ) : (
                    <>
                      <Mic size={17} aria-hidden="true" />
                      <span>{CHAPTER_2_CONTENT.micButton}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleTapButtonClick}
                >
                  <Wind size={17} aria-hidden="true" />
                  <span>{CHAPTER_2_CONTENT.tapButton}</span>
                </button>
              </div>

              {micPanelOpen && (
                <div className="mic-status-panel" role="status" aria-live="polite">
                  {status === 'requesting' && (
                    <p style={{ margin: 0 }}>
                      {CHAPTER_2_CONTENT.micExplanation}
                    </p>
                  )}
                  {status === 'calibrating' && (
                    <p style={{ margin: 0 }}>Listening quietly for a moment to calibrate...</p>
                  )}
                  {status === 'listening' && (
                    <>
                      <p style={{ margin: 0 }}>
                        Ready! Take a gentle breath and blow steadily toward your microphone.
                      </p>
                      <div className="mic-meter-track" aria-hidden="true">
                        <div className="mic-meter-fill" style={{ width: `${level}%` }} />
                      </div>
                      <span style={{ fontSize: '0.78rem', opacity: 0.75 }}>
                        Audio stays in memory only — nothing is ever recorded.
                      </span>
                    </>
                  )}
                  {status === 'error' && (
                    <p style={{ margin: 0, color: '#8f4744' }}>{errorMessage}</p>
                  )}
                </div>
              )}
            </div>
          )}

          {allOut && (
            <div className="celebration-reveal">
              <h2 className="serif-subheading">
                {CHAPTER_2_CONTENT.afterCandles.heading}
              </h2>
              <p className="lead-copy">{CHAPTER_2_CONTENT.afterCandles.body}</p>

              {!showSurprises && (
                <div style={{ marginTop: '18px' }}>
                  <p
                    className="handwritten"
                    style={{ color: 'var(--color-rose)', margin: '0 0 14px' }}
                  >
                    {CHAPTER_2_CONTENT.afterCandles.teaser}
                  </p>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setShowSurprises(true)}
                  >
                    <Gift size={17} aria-hidden="true" />
                    <span>{CHAPTER_2_CONTENT.afterCandles.button}</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {showSurprises && (
            <div style={{ marginTop: '28px', animation: 'fadeInUp 0.8s var(--ease-silk) forwards' }}>
              <p className="lead-copy" style={{ marginBottom: '6px' }}>
                {CHAPTER_2_CONTENT.surprisesIntro}
              </p>

              <div className="gifts-grid">
                {CHAPTER_2_CONTENT.gifts.map((gift) => {
                  const isOpen = openedGifts.has(gift.id);
                  return (
                    <button
                      key={gift.id}
                      type="button"
                      className={`gift-card ${isOpen ? 'is-open' : ''}`}
                      onClick={() => toggleGift(gift.id)}
                      aria-expanded={isOpen}
                    >
                      <span className="gift-card-ribbon">
                        <Gift size={13} aria-hidden="true" />
                        <span>{gift.ribbonLabel}</span>
                      </span>
                      <h3 className="gift-card-title">{gift.title}</h3>
                      {isOpen ? (
                        <p className="gift-card-message">{gift.message}</p>
                      ) : (
                        <span
                          style={{
                            fontSize: '0.84rem',
                            color: 'var(--color-cocoa-muted)',
                            marginTop: '6px',
                          }}
                        >
                          Tap to unwrap
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {allGiftsOpened && (
                <div className="all-gifts-banner" role="status">
                  <Sparkles
                    size={16}
                    style={{ verticalAlign: '-2px', marginRight: '7px' }}
                    aria-hidden="true"
                  />
                  {CHAPTER_2_CONTENT.allGiftsCelebration}
                </div>
              )}

              <button type="button" className="btn-primary" onClick={onProceed}>
                <span>{CHAPTER_2_CONTENT.nextChapterButton}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {chapterPhotos.length > 0 && (
          <PolaroidGallery
            photos={chapterPhotos}
            title="Birthday Moments"
            editable={false}
          />
        )}
      </div>
    </section>
  );
}

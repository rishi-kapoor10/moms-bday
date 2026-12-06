import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  EyeOff,
  ImagePlus,
  RefreshCw,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { CHAPTER_GALLERY_LABELS } from '../data/photosConfig';

export function PhotoManagerModal({
  isOpen,
  onClose,
  storedPhotos,
  staticPhotosCount,
  storageNotice,
  onDismissNotice,
  onAddFiles,
  onUpdatePhoto,
  onReplacePhotoFile,
  onRemovePhoto,
  onMovePhoto,
  onSetCoverPhoto,
  onClearStoredPhotos,
  hideTriggerButton,
  onToggleHideTrigger,
}) {
  const [uploadChapter, setUploadChapter] = useState(1);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-manager-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="photo-modal">
        <header className="photo-modal-header">
          <div>
            <h2
              id="photo-manager-title"
              className="serif-subheading"
              style={{ margin: 0, fontSize: '1.55rem' }}
            >
              Personalise Our Memories
            </h2>
            <p style={{ margin: '2px 0 0', fontSize: '0.82rem', color: 'var(--color-cocoa-soft)' }}>
              Photos stay strictly inside your browser (JPEG, PNG, or WebP) — never uploaded anywhere.
            </p>
          </div>
          <button
            type="button"
            className="polaroid-mini-btn"
            onClick={onClose}
            aria-label="Close memory manager"
            style={{ padding: '8px 12px' }}
          >
            <X size={16} aria-hidden="true" />
            <span>Preview Site</span>
          </button>
        </header>

        <div className="photo-modal-body">
          {storageNotice && (
            <div className="notice-banner" role="status">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                <span>{storageNotice}</span>
                <button
                  type="button"
                  onClick={onDismissNotice}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    textDecoration: 'underline',
                    fontSize: '0.8rem',
                  }}
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          <div className="photo-upload-dropzone">
            <ImagePlus size={26} color="var(--color-gold)" aria-hidden="true" />
            <div style={{ fontWeight: 500 }}>Add photographs from your computer or phone</div>
            <div style={{ fontSize: '0.84rem', color: 'var(--color-cocoa-soft)' }}>
              Choose one or several photos, pick where they belong, and add captions.
            </div>

            <div className="photo-manager-row" style={{ marginTop: '8px', justifyContent: 'center' }}>
              <label htmlFor="upload-chapter-select" className="sr-only">
                Assign uploaded photos to chapter
              </label>
              <select
                id="upload-chapter-select"
                className="field-select"
                style={{ width: 'auto' }}
                value={uploadChapter}
                onChange={(e) => setUploadChapter(Number(e.target.value))}
              >
                {Object.entries(CHAPTER_GALLERY_LABELS).map(([num, label]) => (
                  <option key={num} value={num}>
                    {label}
                  </option>
                ))}
              </select>

              <label className="btn-secondary" style={{ cursor: 'pointer' }}>
                <ImagePlus size={16} aria-hidden="true" />
                <span>Select Photographs</span>
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  onChange={(e) => {
                    if (e.target.files?.length) {
                      onAddFiles(e.target.files, uploadChapter);
                    }
                    e.target.value = '';
                  }}
                />
              </label>
            </div>
          </div>

          {staticPhotosCount > 0 && (
            <p style={{ fontSize: '0.82rem', color: 'var(--color-cocoa-soft)', marginTop: '14px' }}>
              Note: {staticPhotosCount} static photo(s) from <code>src/data/photosConfig.js</code> are
              also included automatically.
            </p>
          )}

          {storedPhotos.length === 0 ? (
            <p
              style={{
                textAlign: 'center',
                color: 'var(--color-cocoa-muted)',
                padding: '28px 12px 10px',
                fontSize: '0.92rem',
              }}
            >
              No browser-uploaded photographs yet. The website already looks complete and graceful
              without photos, or you can add yours above anytime.
            </p>
          ) : (
            <div className="photo-manager-list">
              {storedPhotos.map((photo, index) => (
                <div key={photo.id} className="photo-manager-item">
                  <img
                    src={photo.src}
                    alt={photo.alt || photo.caption}
                    className="photo-manager-thumb"
                  />

                  <div className="photo-manager-fields">
                    <div className="photo-manager-row">
                      <label className="sr-only" htmlFor={`mgr-caption-${photo.id}`}>
                        Caption
                      </label>
                      <input
                        id={`mgr-caption-${photo.id}`}
                        type="text"
                        className="field-input"
                        value={photo.caption}
                        maxLength={90}
                        placeholder="Short caption..."
                        onChange={(e) =>
                          onUpdatePhoto(photo.id, { caption: e.target.value })
                        }
                      />
                    </div>

                    <div className="photo-manager-row">
                      <input
                        type="text"
                        className="field-input"
                        style={{ flex: '1 1 140px' }}
                        value={photo.date || ''}
                        maxLength={40}
                        placeholder="Optional date or note"
                        aria-label="Optional date or note"
                        onChange={(e) => onUpdatePhoto(photo.id, { date: e.target.value })}
                      />
                      <select
                        className="field-select"
                        style={{ flex: '1 1 200px' }}
                        value={photo.chapter}
                        aria-label="Chapter gallery assignment"
                        onChange={(e) =>
                          onUpdatePhoto(photo.id, { chapter: Number(e.target.value) })
                        }
                      >
                        {Object.entries(CHAPTER_GALLERY_LABELS).map(([num, label]) => (
                          <option key={num} value={num}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="photo-manager-row">
                      <button
                        type="button"
                        className="polaroid-mini-btn"
                        onClick={() => onSetCoverPhoto(photo.id)}
                        style={
                          photo.isCover
                            ? {
                                background: 'rgba(198, 166, 107, 0.22)',
                                borderColor: 'var(--color-gold)',
                                color: 'var(--color-cocoa)',
                              }
                            : undefined
                        }
                      >
                        <Star size={12} aria-hidden="true" />
                        <span>{photo.isCover ? 'Cover Photo ✓' : 'Set as Cover'}</span>
                      </button>

                      <button
                        type="button"
                        className="polaroid-mini-btn"
                        disabled={index === 0}
                        onClick={() => onMovePhoto(photo.id, -1)}
                        aria-label="Move photograph earlier"
                      >
                        <ArrowUp size={12} aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        className="polaroid-mini-btn"
                        disabled={index === storedPhotos.length - 1}
                        onClick={() => onMovePhoto(photo.id, 1)}
                        aria-label="Move photograph later"
                      >
                        <ArrowDown size={12} aria-hidden="true" />
                      </button>

                      <label className="polaroid-mini-btn" style={{ cursor: 'pointer' }}>
                        <RefreshCw size={12} aria-hidden="true" />
                        <span>Replace</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="sr-only"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) onReplacePhotoFile(photo.id, file);
                            e.target.value = '';
                          }}
                        />
                      </label>

                      <button
                        type="button"
                        className="polaroid-mini-btn"
                        onClick={() => onRemovePhoto(photo.id)}
                        aria-label="Remove photograph"
                      >
                        <Trash2 size={12} aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <footer className="photo-modal-footer">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <button
              type="button"
              className="polaroid-mini-btn"
              onClick={onToggleHideTrigger}
              title="Hides the footer Personalise button when gifting the site. Press Ctrl/Cmd+Shift+M to show it again."
            >
              <EyeOff size={13} aria-hidden="true" />
              <span>
                {hideTriggerButton
                  ? 'Show Footer Customise Button'
                  : 'Hide Customise Button for Gifting'}
              </span>
            </button>

            {storedPhotos.length > 0 && !confirmClear && (
              <button
                type="button"
                className="polaroid-mini-btn"
                onClick={() => setConfirmClear(true)}
              >
                <Trash2 size={13} aria-hidden="true" />
                <span>Clear Stored Photos</span>
              </button>
            )}

            {confirmClear && (
              <span style={{ display: 'inline-flex', gap: '6px', alignItems: 'center', fontSize: '0.8rem' }}>
                Remove all uploaded photos?
                <button
                  type="button"
                  className="polaroid-mini-btn"
                  style={{ borderColor: 'var(--color-rose)', color: '#8f3f3c' }}
                  onClick={() => {
                    onClearStoredPhotos();
                    setConfirmClear(false);
                  }}
                >
                  Yes, Clear
                </button>
                <button
                  type="button"
                  className="polaroid-mini-btn"
                  onClick={() => setConfirmClear(false)}
                >
                  Cancel
                </button>
              </span>
            )}
          </div>

          <button type="button" className="btn-primary" onClick={onClose}>
            Done & Preview
          </button>
        </footer>
      </div>
    </div>
  );
}

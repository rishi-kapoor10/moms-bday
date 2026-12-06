import { useState } from 'react';
import { RefreshCw, Trash2 } from 'lucide-react';

function PolaroidItem({
  photo,
  editable,
  onUpdatePhoto,
  onReplacePhotoFile,
  onRemovePhoto,
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !photo.src) {
    return null;
  }

  return (
    <figure className="polaroid-card">
      <div className="polaroid-frame">
        <img
          src={photo.src}
          alt={photo.alt || photo.caption || 'Memory photograph'}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      </div>

      {editable && !photo.isStatic ? (
        <>
          <label className="sr-only" htmlFor={`caption-${photo.id}`}>
            Photo caption
          </label>
          <input
            id={`caption-${photo.id}`}
            type="text"
            className="polaroid-caption-input"
            value={photo.caption}
            maxLength={90}
            placeholder="Write a little caption..."
            onChange={(e) => onUpdatePhoto(photo.id, { caption: e.target.value })}
          />

          <label className="sr-only" htmlFor={`date-${photo.id}`}>
            Optional date
          </label>
          <input
            id={`date-${photo.id}`}
            type="text"
            className="polaroid-date-input"
            value={photo.date || ''}
            maxLength={40}
            placeholder="Optional date or place"
            onChange={(e) => onUpdatePhoto(photo.id, { date: e.target.value })}
          />

          <div className="polaroid-controls">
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
        </>
      ) : (
        <figcaption style={{ marginTop: '10px' }}>
          <div className="handwritten" style={{ fontSize: '1.22rem', color: 'var(--color-cocoa)' }}>
            {photo.caption}
          </div>
          {photo.date && (
            <div
              style={{
                fontSize: '0.75rem',
                color: 'var(--color-cocoa-muted)',
                marginTop: '3px',
              }}
            >
              {photo.date}
            </div>
          )}
        </figcaption>
      )}
    </figure>
  );
}

export function PolaroidGallery({
  photos,
  title,
  subtitle,
  editable = false,
  onUpdatePhoto,
  onReplacePhotoFile,
  onRemovePhoto,
}) {
  if (!photos || photos.length === 0) return null;

  return (
    <section className="polaroid-section" aria-label={title || 'Memory gallery'}>
      {title && (
        <h3 className="serif-subheading" style={{ fontSize: '1.45rem', marginBottom: '4px' }}>
          {title}
        </h3>
      )}
      {subtitle && (
        <p style={{ margin: 0, fontSize: '0.84rem', opacity: 0.78 }}>{subtitle}</p>
      )}
      <div className="polaroid-grid">
        {photos.map((photo) => (
          <PolaroidItem
            key={photo.id}
            photo={photo}
            editable={editable}
            onUpdatePhoto={onUpdatePhoto}
            onReplacePhotoFile={onReplacePhotoFile}
            onRemovePhoto={onRemovePhoto}
          />
        ))}
      </div>
    </section>
  );
}

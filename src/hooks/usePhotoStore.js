import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULT_PHOTO_CAPTIONS } from '../data/storyContent';
import { STATIC_PHOTOS } from '../data/photosConfig';

const DB_NAME = 'a-world-for-maa-memories';
const DB_VERSION = 1;
const STORE_NAME = 'photos';
const ACCEPTED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

function openPhotoDB() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open IndexedDB.'));
  });
}

async function idbGetAll() {
  const db = await openPhotoDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
    tx.oncomplete = () => db.close();
  });
}

async function idbPut(record) {
  const db = await openPhotoDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(record);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error || new Error('Failed to write photo to IndexedDB.'));
    };
  });
}

async function idbDelete(id) {
  const db = await openPhotoDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

async function idbClear() {
  const db = await openPhotoDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).clear();
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

function makeId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `photo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * usePhotoStore
 * -------------
 * Stores uploaded photographs locally in IndexedDB as Blobs (never in localStorage
 * and never sent over any network). Falls back to in-memory storage if IndexedDB
 * is unavailable or full.
 */
export function usePhotoStore() {
  const [storedPhotos, setStoredPhotos] = useState([]);
  const [storageNotice, setStorageNotice] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const objectUrlsRef = useRef(new Map());
  const storedPhotosRef = useRef([]);

  useEffect(() => {
    storedPhotosRef.current = storedPhotos;
  }, [storedPhotos]);

  const createTrackedUrl = useCallback((id, blob) => {
    const existing = objectUrlsRef.current.get(id);
    if (existing) {
      URL.revokeObjectURL(existing);
    }
    const url = URL.createObjectURL(blob);
    objectUrlsRef.current.set(id, url);
    return url;
  }, []);

  const revokeTrackedUrl = useCallback((id) => {
    const existing = objectUrlsRef.current.get(id);
    if (existing) {
      URL.revokeObjectURL(existing);
      objectUrlsRef.current.delete(id);
    }
  }, []);

  useEffect(() => {
    let active = true;
    idbGetAll()
      .then((records) => {
        if (!active) return;
        const sorted = [...records].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        const hydrated = sorted.map((rec) => ({
          id: rec.id,
          src: rec.blob ? createTrackedUrl(rec.id, rec.blob) : '',
          blob: rec.blob,
          caption: rec.caption || DEFAULT_PHOTO_CAPTIONS[0],
          date: rec.date || '',
          chapter: Number(rec.chapter) || 1,
          isCover: Boolean(rec.isCover),
          order: rec.order ?? 0,
          alt: rec.alt || rec.caption || 'Personal family memory photograph',
          isStatic: false,
        }));
        setStoredPhotos(hydrated);
        setIsLoaded(true);
      })
      .catch(() => {
        if (!active) return;
        setStorageNotice(
          'Local browser storage is unavailable here. You can still preview your photographs during this visit, though they may not persist after closing the page.'
        );
        setIsLoaded(true);
      });

    return () => {
      active = false;
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrlsRef.current.clear();
    };
  }, [createTrackedUrl]);

  const persistRecord = useCallback(async (photo) => {
    try {
      await idbPut({
        id: photo.id,
        blob: photo.blob,
        caption: photo.caption,
        date: photo.date,
        chapter: photo.chapter,
        isCover: photo.isCover,
        order: photo.order,
        alt: photo.alt,
      });
    } catch {
      setStorageNotice(
        'Browser storage is full or restricted. Your photographs will remain visible during this session, but may not persist after closing the page.'
      );
    }
  }, []);

  const addFiles = useCallback(
    async (fileList, defaultChapter = 1) => {
      const files = Array.from(fileList || []);
      const validFiles = files.filter((file) => ACCEPTED_TYPES.has(file.type));
      if (validFiles.length === 0) {
        setStorageNotice('Please select JPEG, PNG, or WebP photographs.');
        return 0;
      }

      const current = storedPhotosRef.current;
      const baseOrder = current.length;
      const newEntries = validFiles.map((file, idx) => {
        const id = makeId();
        const caption =
          DEFAULT_PHOTO_CAPTIONS[(baseOrder + idx) % DEFAULT_PHOTO_CAPTIONS.length];
        return {
          id,
          src: createTrackedUrl(id, file),
          blob: file,
          caption,
          date: '',
          chapter: Number(defaultChapter) || 1,
          isCover: false,
          order: baseOrder + idx,
          alt: caption,
          isStatic: false,
        };
      });

      const next = [...current, ...newEntries];
      storedPhotosRef.current = next;
      setStoredPhotos(next);
      await Promise.all(newEntries.map((item) => persistRecord(item)));
      return newEntries.length;
    },
    [createTrackedUrl, persistRecord]
  );

  const updatePhoto = useCallback(
    async (id, patch) => {
      const current = storedPhotosRef.current;
      let updatedItem = null;
      const next = current.map((item) => {
        if (item.id !== id) return item;
        updatedItem = {
          ...item,
          ...patch,
          alt: patch.caption !== undefined ? patch.caption || 'Memory photograph' : item.alt,
        };
        return updatedItem;
      });
      if (updatedItem) {
        storedPhotosRef.current = next;
        setStoredPhotos(next);
        await persistRecord(updatedItem);
      }
    },
    [persistRecord]
  );

  const replacePhotoFile = useCallback(
    async (id, file) => {
      if (!file || !ACCEPTED_TYPES.has(file.type)) {
        setStorageNotice('Please choose a JPEG, PNG, or WebP photograph.');
        return;
      }
      const nextSrc = createTrackedUrl(id, file);
      const current = storedPhotosRef.current;
      let updatedItem = null;
      const next = current.map((item) => {
        if (item.id !== id) return item;
        updatedItem = { ...item, blob: file, src: nextSrc };
        return updatedItem;
      });
      if (updatedItem) {
        storedPhotosRef.current = next;
        setStoredPhotos(next);
        await persistRecord(updatedItem);
      }
    },
    [createTrackedUrl, persistRecord]
  );

  const removePhoto = useCallback(
    async (id) => {
      revokeTrackedUrl(id);
      const next = storedPhotosRef.current.filter((item) => item.id !== id);
      storedPhotosRef.current = next;
      setStoredPhotos(next);
      try {
        await idbDelete(id);
      } catch {
        // ignore if in-memory fallback
      }
    },
    [revokeTrackedUrl]
  );

  const movePhoto = useCallback(
    async (id, direction) => {
      const current = storedPhotosRef.current;
      const idx = current.findIndex((p) => p.id === id);
      const targetIdx = idx + direction;
      if (idx < 0 || targetIdx < 0 || targetIdx >= current.length) return;

      const reordered = [...current];
      const [moved] = reordered.splice(idx, 1);
      reordered.splice(targetIdx, 0, moved);
      const normalized = reordered.map((item, i) => ({ ...item, order: i }));

      storedPhotosRef.current = normalized;
      setStoredPhotos(normalized);
      await Promise.all(normalized.map((item) => persistRecord(item)));
    },
    [persistRecord]
  );

  const setCoverPhoto = useCallback(
    async (id) => {
      const next = storedPhotosRef.current.map((item) => ({
        ...item,
        isCover: item.id === id ? !item.isCover : false,
      }));
      storedPhotosRef.current = next;
      setStoredPhotos(next);
      await Promise.all(next.map((item) => persistRecord(item)));
    },
    [persistRecord]
  );

  const clearStoredPhotos = useCallback(async () => {
    storedPhotosRef.current.forEach((p) => revokeTrackedUrl(p.id));
    storedPhotosRef.current = [];
    setStoredPhotos([]);
    try {
      await idbClear();
    } catch {
      // ignore
    }
  }, [revokeTrackedUrl]);

  const allPhotos = useMemo(() => {
    const statics = (STATIC_PHOTOS || []).map((item, i) => ({
      ...item,
      chapter: Number(item.chapter) || 1,
      order: item.order ?? i,
      isStatic: true,
      alt: item.alt || item.caption || 'Personal memory photograph',
    }));
    return [...statics, ...storedPhotos];
  }, [storedPhotos]);

  const coverPhoto = useMemo(
    () => allPhotos.find((p) => p.isCover) || null,
    [allPhotos]
  );

  const getPhotosForChapter = useCallback(
    (chapterNumber) =>
      allPhotos.filter((p) => Number(p.chapter) === Number(chapterNumber)),
    [allPhotos]
  );

  return {
    isLoaded,
    storedPhotos,
    allPhotos,
    coverPhoto,
    storageNotice,
    setStorageNotice,
    getPhotosForChapter,
    addFiles,
    updatePhoto,
    replacePhotoFile,
    removePhoto,
    movePhoto,
    setCoverPhoto,
    clearStoredPhotos,
  };
}

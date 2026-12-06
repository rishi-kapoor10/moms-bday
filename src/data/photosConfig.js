/**
 * photosConfig.js
 * ----------------
 * Optional static photo and music configuration.
 *
 * If you prefer to add photographs directly into `public/photos/`,
 * list them below and they will appear automatically alongside any
 * photos uploaded through the "Personalise Our Memories" drawer.
 *
 * Example:
 * {
 *   id: 'static-cover',
 *   src: '/photos/maa-cover.jpg',
 *   caption: "A little moment I'll always keep.",
 *   date: '',
 *   chapter: 1, // 1, 2, 3, or 4
 *   isCover: true,
 *   alt: 'A warm photograph of Maa',
 * }
 */

export const STATIC_PHOTOS = [];

/**
 * Optional path to an ambient music file placed inside `public/audio/`
 * (for example: '/audio/ambient.mp3').
 * Leave as null to use the built-in gentle Web Audio harmonic music box.
 */
export const OPTIONAL_AUDIO_SRC = null;

export const CHAPTER_GALLERY_LABELS = {
  1: 'Chapter 1 — Opening Keepsakes',
  2: 'Chapter 2 — Birthday Moments',
  3: 'Chapter 3 — Starlight Keepsakes',
  4: 'Chapter 4 — Letter Keepsakes',
};

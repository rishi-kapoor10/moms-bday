# A World That Begins With You — A Birthday Experience for Maa

An intimate, chapter-based interactive birthday website created as a personal digital gift from a son to his mother (**Maa**).

The experience unfolds across four sequential chapters:

1. **A World That Begins With You** — Warm ivory opening letter, optional cover cameo, particle burst transition, and Polaroid memory gallery.
2. **A Birthday With Little Surprises** — Illustrated birthday cake with animated candlelight, optional microphone blow-out (Web Audio API) plus universal tap-to-blow support, celebratory confetti, and three interactive gift boxes.
3. **If Every Star Were a Thank You** — Midnight-blue sky with 16 interactive stars that connect into a glowing constellation as each gratitude message is discovered.
4. **Letters I Don't Say Out Loud** — Sunlit paper-textured sanctuary with four wax-sealed envelopes, letter reveal animations, and an emotional finale.

---

## 1. Local Setup & Running

**Requirements:** Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build and preview it locally:

```bash
npm run build
npm run preview
```

No backend, database, account, or API key is required.

---

## 2. Adding & Replacing Personal Photographs

You have **two ways** to include photographs of you and Maa, and both work cleanly without any external server:

### Method A: In-Browser Photo Manager (No Code Editing)

1. Open the website and click the discreet **Personalise Our Memories** button at the bottom of the screen (or click **Add Our Memories** in Chapter 1).
2. Select one or multiple **JPEG, PNG, or WebP** photographs from your computer or phone.
3. For each photo, you can:
   - Edit the handwritten caption or add an optional date/note.
   - Assign it to Chapter 1, 2, 3, or 4.
   - Set one photo as the **Cover Photo** (displayed as a framed medallion on Chapter 1).
   - Reorder, replace, or remove photos, or clear all stored browser photos.
4. Photographs are stored locally inside your browser using **IndexedDB** (`a-world-for-maa-memories`). They are never transmitted to any server.
   - *Note:* Because IndexedDB belongs to the specific browser and device you upload from, photos added via Method A stay on that device. If you are deploying a permanent gift link for Maa to open on her phone, use **Method B** below before deploying.
5. Before sharing the site on a shared screen, you can click **Hide Customise Button for Gifting** inside the photo manager. To bring it back anytime, press `Ctrl + Shift + M` (Windows/Linux) or `Cmd + Shift + M` (Mac), or triple-click *"For Maa, with all my love ♡"* in the footer.

### Method B: Static Folder (`public/photos/`) for Deployment

1. Place your image files (JPEG, PNG, or WebP) inside `public/photos/`, for example:
   ```text
   public/
     photos/
       maa-cover.jpg
       childhood-memory.jpg
       favourite-photo.jpg
   ```
2. Open `src/data/photosConfig.js` and add entries to `STATIC_PHOTOS`:
   ```js
   export const STATIC_PHOTOS = [
     {
       id: 'cover-1',
       src: '/photos/maa-cover.jpg',
       caption: "A little moment I'll always keep.",
       date: '',
       chapter: 1,
       isCover: true,
       alt: 'Maa smiling warmly',
     },
     {
       id: 'memory-2',
       src: '/photos/childhood-memory.jpg',
       caption: 'One of my favourite pieces of our story.',
       date: '',
       chapter: 2,
       isCover: false,
       alt: 'A favourite family memory',
     },
   ];
   ```
3. Rebuild (`npm run build`) or deploy — these photos will be bundled into the static site for everyone who opens the link.

The website also looks complete and intentional even if **no photographs** are added at all.

---

## 3. Customising Text, Colours & Optional Music

### Text, Stars, Gifts & Letters
All copy lives in a single file:
- `src/data/storyContent.js` — Edit headings, opening note, cake messages, gift box messages, the 16 star thank-yous, or the 4 letters.

### Colours & Fonts
All design tokens live in:
- `src/styles/tokens.css` — Adjust `--color-ivory`, `--color-cream`, `--color-rose`, `--color-dusty-pink`, `--color-gold`, `--color-cocoa`, `--color-navy`, and font variables.

### Optional Background Music File
By default, enabling **Gentle Sound** plays soft, non-intrusive harmonic chimes synthesized locally with the Web Audio API (zero external audio files required, and never autoplayed).

If you would like to use your own music file:
1. Place an audio file (such as `ambient.mp3`) into `public/audio/ambient.mp3`.
2. Update `OPTIONAL_AUDIO_SRC` in `src/data/photosConfig.js` to `'/audio/ambient.mp3'`.

---

## 4. Deploying to Netlify or Vercel

Because this is a pure static Vite + React app, deployment takes less than two minutes:

### Netlify
1. Push your project to GitHub/GitLab/Bitbucket (or run `npm run build` locally and drag the `dist/` folder into Netlify Drop).
2. If connecting a Git repository:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

### Vercel
1. Import your repository in Vercel (or run `npx vercel` in the project directory).
2. Vercel auto-detects Vite:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`

---

## 5. Privacy & Accessibility Notes

- **Microphone:** Only requested when **Blow Out the Candles** is clicked. Audio is analysed live in memory to detect sustained breath amplitude and immediately released — nothing is ever recorded or stored. **Tap to Blow Out the Candles** always works on iPhones, tablets, and desktops without microphone access.
- **Reduced Motion:** Respects `prefers-reduced-motion` across particle canvases, transitions, and CSS animations.
- **Keyboard & Touch:** Semantic buttons, dialogs (`Escape` to close), focus outlines, and 44px+ touch targets for mobile devices.

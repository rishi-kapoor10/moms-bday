/**
 * storyContent.js
 * ----------------
 * All chapter copy, messages, stars, gifts, and letters live here
 * so you can easily personalise any word without touching component code.
 */

export const CHAPTERS = [
  {
    id: 1,
    slug: 'beginning',
    title: 'A World That Begins With You',
    shortLabel: 'Beginning',
    theme: 'ivory',
  },
  {
    id: 2,
    slug: 'birthday',
    title: 'A Birthday With Little Surprises',
    shortLabel: 'Birthday',
    theme: 'cream',
  },
  {
    id: 3,
    slug: 'stars',
    title: 'If Every Star Were a Thank You',
    shortLabel: 'Thank Yous',
    theme: 'night',
  },
  {
    id: 4,
    slug: 'letters',
    title: "Letters I Don't Say Out Loud",
    shortLabel: 'Letters',
    theme: 'letter',
  },
];

export const DEFAULT_PHOTO_CAPTIONS = [
  "A little moment I'll always keep.",
  'One of my favourite pieces of our story.',
  'Some memories never stop feeling like home.',
  'If I could bottle up a moment, it might be this one.',
];

export const CHAPTER_1_CONTENT = {
  eyebrow: 'A LITTLE WORLD, MADE WITH ALL MY LOVE',
  heading: 'A World That Begins With You',
  openingNote: [
    'Dear Maa,',
    'Before I knew what the world was, you were already my whole world.',
    'You were my first home, my safest place, my quietest comfort, and the heart behind so many of my happiest memories.',
    'There are a thousand things I could say to you, and somehow, the simplest words still feel too small.',
    'So today, I made you something.',
    "A little journey through all the love that words don't always know how to hold.",
    'This is for you, Maa.',
    'Always and forever.',
  ],
  primaryButton: 'Step Into Our Little World',
  handwrittenCaption: 'Made with all my heart, just for you ♡',
  memoriesButton: 'Add Our Memories',
  memoriesHeading: 'Little Polaroids of Us',
  memoriesSubheading:
    'Photographs stay quietly inside this browser — never uploaded anywhere else.',
};

export const CHAPTER_2_CONTENT = {
  heading: 'Today, the world celebrates you.',
  supportingMessage:
    'Because someone as wonderful as you deserves a little magic, a little laughter, and all the happiness in the world.',
  birthdayLine: 'Happy Birthday, Maa ♡',
  wishPrompt: 'Make a little wish, Maa.',
  wishSubprompt:
    'Take a deep breath, make your wish, and blow out your candles.',
  micButton: 'Blow Out the Candles',
  tapButton: 'Tap to Blow Out the Candles',
  micExplanation:
    'If you allow microphone access for a moment, you can blow gently toward your screen to put out the candles. Nothing is ever recorded or saved.',
  afterCandles: {
    heading: 'May every wish your heart makes find its way to you.',
    body: "Maa, you've spent so much of your life making other people happy. Today, I hope happiness finds its way back to you in a thousand beautiful little ways.",
    teaser: 'One more little surprise awaits you.',
    button: 'Discover Your Little Surprises',
  },
  surprisesIntro: 'Three little keepsakes, wrapped just for you.',
  allGiftsCelebration:
    'Every little gift is yours to keep — just like every smile you have given me.',
  gifts: [
    {
      id: 'reminder',
      title: 'A Little Reminder',
      ribbonLabel: 'Gift One',
      message:
        'You are loved more deeply than words can explain, appreciated more than you probably realise, and cherished in more ways than you will ever know.',
    },
    {
      id: 'promise',
      title: 'A Tiny Promise',
      ribbonLabel: 'Gift Two',
      message:
        'No matter how busy life becomes or how much I grow, I will always want to make time for you, create memories with you, and remind you how special you are to me.',
    },
    {
      id: 'wish',
      title: 'A Wish for You',
      ribbonLabel: 'Gift Three',
      message:
        'I wish you more peaceful mornings, more reasons to laugh, more moments of pride, more adventures, more good health, and countless little reasons to feel happy.',
    },
  ],
  nextChapterButton: "There's something written in the stars for you...",
};

export const CHAPTER_3_CONTENT = {
  heading: 'If Every Star Were a Thank You',
  supportingMessage:
    'If I could turn every thank you into a star, Maa, the sky would never be dark again.',
  introParagraphs: [
    'There are so many little things I am grateful for. Some are too big to explain, and some are so small that I may not even have noticed them until much later.',
    'Tonight, let the stars say a few of them for me.',
  ],
  stars: [
    {
      id: 1,
      x: 14,
      y: 24,
      size: 1.08,
      name: 'First Home',
      message:
        'Thank you for being my first home, long before I knew what home meant.',
    },
    {
      id: 2,
      x: 26,
      y: 16,
      size: 0.96,
      name: 'Unconditional',
      message: 'Thank you for the love that never asked me to earn it.',
    },
    {
      id: 3,
      x: 39,
      y: 25,
      size: 1.04,
      name: 'Ordinary Magic',
      message:
        'Thank you for the little things you did that may have seemed ordinary to you, but meant the world to me.',
    },
    {
      id: 4,
      x: 52,
      y: 14,
      size: 0.94,
      name: 'Patience',
      message:
        'Thank you for being patient with me, even on the days I made it difficult.',
    },
    {
      id: 5,
      x: 66,
      y: 22,
      size: 1.12,
      name: 'Quiet Faith',
      message:
        'Thank you for believing in me when I was still figuring out who I wanted to become.',
    },
    {
      id: 6,
      x: 81,
      y: 17,
      size: 1.0,
      name: 'Belonging',
      message:
        'Thank you for the comfort of knowing that, no matter what happens, there is a place where I belong.',
    },
    {
      id: 7,
      x: 86,
      y: 38,
      size: 0.96,
      name: 'Gentle Wisdom',
      message:
        'Thank you for teaching me things through your actions that no book could ever teach me.',
    },
    {
      id: 8,
      x: 72,
      y: 44,
      size: 1.06,
      name: 'Smallest Details',
      message:
        'Thank you for every time you put love into the smallest details.',
    },
    {
      id: 9,
      x: 57,
      y: 38,
      size: 1.02,
      name: 'Shared Joy',
      message:
        'Thank you for celebrating my happiness as if it were your own.',
    },
    {
      id: 10,
      x: 42,
      y: 46,
      size: 1.1,
      name: 'Roots & Wings',
      message:
        'Thank you for giving me roots to grow from and the courage to find my own way.',
    },
    {
      id: 11,
      x: 24,
      y: 41,
      size: 0.98,
      name: 'Warmth',
      message:
        'Thank you for the laughter, the warmth, and the little moments that make life feel beautiful.',
    },
    {
      id: 12,
      x: 13,
      y: 59,
      size: 1.02,
      name: 'Still Learning',
      message:
        'Thank you for loving me in ways I am still learning to understand.',
    },
    {
      id: 13,
      x: 31,
      y: 66,
      size: 0.95,
      name: 'Simply You',
      message:
        'Thank you for being you, without needing to be anything else.',
    },
    {
      id: 14,
      x: 51,
      y: 65,
      size: 1.08,
      name: 'Unseen Care',
      message:
        'Thank you for every sacrifice I saw, and for the countless things I may never fully know.',
    },
    {
      id: 15,
      x: 70,
      y: 68,
      size: 0.96,
      name: 'Kindness',
      message:
        'Thank you for making the world a little kinder simply by being in it.',
    },
    {
      id: 16,
      x: 84,
      y: 80,
      size: 1.24,
      name: 'North Star',
      message:
        'And above all, thank you for being my Maa. That will always be one of the greatest gifts of my life.',
    },
  ],
  constellationEdges: [
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 8],
    [8, 9],
    [9, 10],
    [10, 11],
    [11, 1],
    [11, 12],
    [12, 13],
    [13, 10],
    [13, 14],
    [14, 9],
    [14, 15],
    [15, 8],
    [15, 16],
  ],
  completionHeading:
    'If every star were a thank you, Maa, I would still run out of stars before I ran out of reasons.',
  completionSubtext:
    "There's one thing I want to tell you, without hiding it in the stars.",
  nextChapterButton: 'Read My Letters',
};

export const CHAPTER_4_CONTENT = {
  heading: "Letters I Don't Say Out Loud",
  openingMessage: [
    'Some feelings are easy to carry and difficult to say.',
    'Some thank-yous arrive too late, some hugs last shorter than they should, and some words stay in our hearts because we assume the people we love already know.',
    "But today, Maa, I don't want to assume.",
    'I want you to know.',
  ],
  letters: [
    {
      id: 'letter-1',
      numberLabel: 'Letter I',
      title: 'Things I Should Say More Often',
      sealText: 'I',
      paragraphs: [
        'Dear Maa,',
        "I don't think I tell you enough how much you mean to me.",
        'Sometimes, in the middle of everyday life, I forget to stop and say the simplest things.',
        'Thank you for being there. Thank you for caring. Thank you for the little things that often go unnoticed. Thank you for making even the ordinary days feel special.',
        'I may not always express it perfectly, but please never mistake my silence for a lack of love.',
        'You mean more to me than I could ever fit into a single letter.',
        'I love you, Maa. More than these words could ever explain.',
      ],
    },
    {
      id: 'letter-2',
      numberLabel: 'Letter II',
      title: "Things I'm Beginning to Understand",
      sealText: 'II',
      paragraphs: [
        'Dear Maa,',
        'As I grow older, I find myself understanding little things differently.',
        'I understand that love is not always a grand gesture. Sometimes, it is a small reminder, an extra helping of food, a question about how the day went, a worry hidden behind a smile, or simply being there without being asked.',
        'I am beginning to understand how much love can live inside the smallest things.',
        'And the more I understand, the more grateful I feel for you.',
        'If I can carry even a little of your kindness, your strength, and your way of loving people into the world, I will consider myself fortunate.',
        'Thank you for showing me what love can look like, Maa.',
      ],
    },
    {
      id: 'letter-3',
      numberLabel: 'Letter III',
      title: 'My Little Promise to You',
      sealText: 'III',
      paragraphs: [
        'Dear Maa,',
        'Life will keep moving. I will keep growing, learning, making mistakes, and finding my way through the world.',
        'But through all of it, I want to remember what matters.',
        "I want to keep making memories with you. I want to make time for the conversations that don't need a reason. I want to celebrate the little things with you, listen when you need me, and be there in the moments that matter.",
        'I know I cannot repay every kindness or return every sacrifice. Love was never a transaction, and yours certainly never was.',
        'But I can keep choosing to show you that you matter.',
        'I hope I can make you proud, make you laugh, and give you countless reasons to smile.',
        'And I hope that, wherever life takes me, you will always feel how deeply you are loved.',
      ],
    },
    {
      id: 'letter-4',
      numberLabel: 'Letter IV',
      title: 'If You Remember Just One Thing',
      sealText: 'IV',
      isFinal: true,
      paragraphs: [
        'Dear Maa,',
        'If there is just one thing I want you to remember from today, it is this:',
        'You are so, so loved.',
        'Not because of everything you do for everyone. Not because of how much you give, how much you carry, or how many things you manage to make better.',
        'You are loved simply because you are you.',
        'You deserve happiness that asks nothing of you. You deserve rest without guilt, laughter without a reason, mornings that feel peaceful, and days filled with things that make your heart happy.',
        'I hope life gives you back some of the beautiful things you have given to the people around you.',
        'And if I ever get so caught up in growing up that I forget to say it often enough, I hope you will remember this little world I made for you.',
        'Every word here comes from a place in my heart that will always belong to you.',
        'Happy Birthday, Maa.',
        'Thank you for being my first home, my constant comfort, and one of the greatest blessings of my life.',
        'I love you. Today, tomorrow, and in all the ordinary days in between.',
        'Forever your son. ♡',
      ],
    },
  ],
  finale: {
    eyebrow: 'One last thing, Maa...',
    statement:
      'Of all the things I could ever become, I hope I never stop being someone who makes you feel loved.',
    closingTitle: 'Happy Birthday, Maa.',
    signature: 'Forever your son. Always your little one. ♡',
    restartButton: 'Read It All Again',
  },
};
